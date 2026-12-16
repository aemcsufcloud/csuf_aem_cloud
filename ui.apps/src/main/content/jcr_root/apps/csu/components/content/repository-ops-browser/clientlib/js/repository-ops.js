(function (window, document) {
    "use strict";

    function boot($) {
    if (!$) {
        return;
    }

    var API = "/bin/csuf/repositoryOps";
    var currentPath = "";
    var opsConfig = {
        allowAddNode: true,
        allowDeleteNode: true,
        allowDeleteProperty: true
    };

    if (!$("[data-repo-ops-ui-version]").length) {
        // eslint-disable-next-line no-console
        console.warn("Repository Ops UI v2 component not found — install ui.apps package");
    }

    function showMessage(text, type) {
        var $el = $("#repo-ops-message");
        $el.removeClass("d-none alert-danger alert-success alert-warning");
        $el.addClass(type === "error" ? "alert-danger" : "alert-success");
        $el.text(text);
        if (type !== "error") {
            $el.removeClass("d-none");
        }
    }

    function getCsrfHeaders() {
        var token = window.Granite && window.Granite.CSRF_TOKEN ? window.Granite.CSRF_TOKEN : "";
        if (token) {
            return { "CSRF-Token": token };
        }
        return {};
    }

    function apiGet(params) {
        return $.ajax({
            url: API,
            method: "GET",
            data: params,
            dataType: "json"
        });
    }

    function apiPost(body) {
        return $.ajax({
            url: API,
            method: "POST",
            contentType: "application/json",
            data: JSON.stringify(body),
            headers: getCsrfHeaders(),
            dataType: "json"
        });
    }

    function formatValue(val) {
        if (val === null || val === undefined) {
            return "";
        }
        if (Array.isArray(val)) {
            return val.join(", ");
        }
        if (typeof val === "object") {
            return JSON.stringify(val);
        }
        return String(val);
    }

    function setNodeActionsEnabled(enabled) {
        $("#repo-ops-save").prop("disabled", !enabled);
        $("#repo-ops-add-prop").prop("disabled", !enabled);
        $("#repo-ops-add-node").prop("disabled", !enabled || !opsConfig.allowAddNode);
        $("#repo-ops-delete-node").prop("disabled", !enabled || !opsConfig.allowDeleteNode);
        $("#repo-ops-crxde-add").prop("disabled", !enabled);
    }

    function renderChildren(children) {
        var $list = $("#repo-ops-children").empty();
        if (!children || !children.length) {
            $list.append('<li class="list-group-item text-muted">No children</li>');
            return;
        }
        children.forEach(function (c) {
            var $li = $('<li class="list-group-item"></li>').text(c.name);
            $li.attr("data-path", c.path);
            $li.on("click", function () {
                $("#repo-ops-path").val(c.path);
                loadPath(c.path);
            });
            $list.append($li);
        });
    }

    function renderProperties(node) {
        var $tbody = $("#repo-ops-props-table tbody").empty();
        $("#repo-ops-node-meta").text(
            "Path: " + node.path + " | primaryType: " + (node.primaryType || "")
        );
        var props = node.properties || [];
        props.forEach(function (p) {
            var val = formatValue(p.value);
            var $tr = $("<tr></tr>");
            $tr.append($("<td></td>").text(p.name));
            var $input = $('<input type="text" class="form-control form-control-sm"/>');
            $input.val(val);
            $input.attr("data-prop", p.name);
            if (!p.editable) {
                $input.prop("readonly", true).addClass("repo-ops-prop-readonly");
            }
            $tr.append($("<td></td>").append($input));
            $tr.append($("<td></td>").text(p.type || ""));
            var $actionTd = $("<td class='text-center'></td>");
            if (p.editable && opsConfig.allowDeleteProperty) {
                $actionTd.append(
                    $('<button type="button" class="btn btn-outline-danger btn-sm repo-ops-remove-prop" title="Mark property for deletion on save">&times;</button>')
                        .attr("data-remove-prop", p.name)
                );
            }
            $tr.append($actionTd);
            $tbody.append($tr);
        });
        setNodeActionsEnabled(true);
    }

    function loadPath(path) {
        currentPath = path;
        showMessage("Loading…", "success");
        apiGet({ action: "tree", path: path })
            .done(function (res) {
                if (res.status !== "success") {
                    showMessage(res.message || "Load failed", "error");
                    return;
                }
                renderProperties(res.data.node);
                renderChildren(res.data.children && res.data.children.children);
                $("#repo-ops-message").addClass("d-none");
            })
            .fail(function (xhr) {
                showMessage(parseError(xhr, "Request failed"), "error");
            });
    }

    function collectEditableChanges() {
        var properties = {};
        var removeProperties = [];
        $("#repo-ops-props-table tbody tr").each(function () {
            var $row = $(this);
            if ($row.attr("data-marked-remove") === "true") {
                var propName = $row.attr("data-prop-name");
                if (propName) {
                    removeProperties.push(propName);
                }
                return;
            }
            var $nameInput = $row.find("input[data-new-prop-name]");
            var $input = $row.find("input[data-prop]");
            if ($nameInput.length) {
                var newName = $nameInput.val().trim();
                if (newName) {
                    properties[newName] = $input.val();
                }
                return;
            }
            if ($input.length && !$input.prop("readonly")) {
                var name = $input.attr("data-prop");
                properties[name] = $input.val();
            }
        });
        return { properties: properties, removeProperties: removeProperties };
    }

    $(document).on("click", "#repo-ops-load", function () {
        var path = $("#repo-ops-path").val().trim();
        if (!path) {
            showMessage("Enter a path", "error");
            return;
        }
        loadPath(path);
    });

    $(document).on("click", "#repo-ops-save", function () {
        if (!currentPath) {
            return;
        }
        var collected = collectEditableChanges();
        apiPost({
            action: "updateProperties",
            path: currentPath,
            properties: collected.properties,
            removeProperties: collected.removeProperties
        })
            .done(function (res) {
                if (res.status !== "success") {
                    showMessage(res.message || "Save failed", "error");
                    return;
                }
                var msg = "Saved.";
                if (res.data && res.data.inboxAssigneeSynced) {
                    msg += " task_details assignee synced.";
                }
                showMessage(msg, "success");
                renderProperties(res.data);
            })
            .fail(function (xhr) {
                showMessage(parseError(xhr, "Save failed"), "error");
            });
    });

    $(document).on("click", "#repo-ops-add-prop", function () {
        var $tbody = $("#repo-ops-props-table tbody");
        var $tr = $("<tr></tr>");
        $tr.append($('<td><input type="text" class="form-control form-control-sm" data-new-prop-name placeholder="propertyName"/></td>'));
        $tr.append($('<td><input type="text" class="form-control form-control-sm" data-prop data-new-prop value=""/></td>'));
        $tr.append($("<td></td>").text("String"));
        $tr.append($('<td class="text-center"><button type="button" class="btn btn-link btn-sm text-danger repo-ops-drop-new-row">Drop</button></td>'));
        $tbody.append($tr);
    });

    $(document).on("click", ".repo-ops-drop-new-row", function () {
        $(this).closest("tr").remove();
    });

    $(document).on("click", ".repo-ops-remove-prop", function () {
        var prop = $(this).attr("data-remove-prop");
        var $tr = $(this).closest("tr");
        $tr.attr("data-marked-remove", "true");
        $tr.attr("data-prop-name", prop);
        $tr.addClass("table-danger text-muted");
        $tr.find("input").prop("readonly", true);
        $(this).prop("disabled", true).text("—");
    });

    $(document).on("click", "#repo-ops-crxde-add", function () {
        if (!currentPath) {
            showMessage("Load a node first", "error");
            return;
        }
        var name = $("#repo-ops-new-prop-name").val().trim();
        var type = $("#repo-ops-new-prop-type").val();
        var value = $("#repo-ops-new-prop-value").val();
        var multi = $("#repo-ops-new-prop-multi").is(":checked");
        if (!name) {
            showMessage("Property Name is required", "error");
            return;
        }
        apiPost({
            action: "addProperty",
            path: currentPath,
            name: name,
            type: type,
            value: value,
            multi: multi
        }).done(function (res) {
            if (res.status !== "success") {
                showMessage(res.message || "Add failed", "error");
                return;
            }
            showMessage("Property \"" + name + "\" added.", "success");
            $("#repo-ops-new-prop-name").val("");
            $("#repo-ops-new-prop-value").val("");
            $("#repo-ops-new-prop-multi").prop("checked", false);
            renderProperties(res.data);
            apiGet({ action: "children", path: currentPath }).done(function (cRes) {
                if (cRes.status === "success" && cRes.data) {
                    renderChildren(cRes.data.children);
                }
            });
        }).fail(function (xhr) {
            showMessage(parseError(xhr, "Add failed"), "error");
        });
    });

    $(document).on("click", "#repo-ops-add-node", function () {
        if (!currentPath) {
            showMessage("Load a node first", "error");
            return;
        }
        var nodeName = $("#repo-ops-new-node-name").val().trim();
        var primaryType = $("#repo-ops-new-node-type").val();
        if (!nodeName) {
            showMessage("Enter a child node name", "error");
            return;
        }
        apiPost({
            action: "addNode",
            parentPath: currentPath,
            nodeName: nodeName,
            primaryType: primaryType
        }).done(function (res) {
            if (res.status !== "success") {
                showMessage(res.message || "Create failed", "error");
                return;
            }
            showMessage("Child node created.", "success");
            $("#repo-ops-new-node-name").val("");
            loadPath(currentPath);
        }).fail(function (xhr) {
            showMessage(parseError(xhr, "Create failed"), "error");
        });
    });

    $(document).on("click", "#repo-ops-delete-node", function () {
        if (!currentPath) {
            return;
        }
        if (!window.confirm("Delete this node? It must have no children.\n\n" + currentPath)) {
            return;
        }
        apiPost({ action: "deleteNode", path: currentPath }).done(function (res) {
            if (res.status !== "success") {
                showMessage(res.message || "Delete failed", "error");
                return;
            }
            var parent = res.data && res.data.parentPath ? res.data.parentPath : "/var/workflow/instances";
            showMessage("Node deleted.", "success");
            $("#repo-ops-path").val(parent);
            loadPath(parent);
        }).fail(function (xhr) {
            showMessage(parseError(xhr, "Delete failed"), "error");
        });
    });

    function parseError(xhr, fallback) {
        try {
            if (xhr.responseJSON && xhr.responseJSON.message) {
                return xhr.responseJSON.message;
            }
            if (xhr.responseText) {
                var parsed = JSON.parse(xhr.responseText);
                if (parsed.message) {
                    return parsed.message;
                }
            }
        } catch (ignore) { /* use default */ }
        return fallback;
    }

    $(function () {
        setNodeActionsEnabled(false);
        apiGet({ action: "config" }).done(function (res) {
            if (res.status === "success" && res.data) {
                if (typeof res.data.allowAddNode === "boolean") {
                    opsConfig.allowAddNode = res.data.allowAddNode;
                }
                if (typeof res.data.allowDeleteNode === "boolean") {
                    opsConfig.allowDeleteNode = res.data.allowDeleteNode;
                }
                if (typeof res.data.allowDeleteProperty === "boolean") {
                    opsConfig.allowDeleteProperty = res.data.allowDeleteProperty;
                }
                if (res.data.allowedRoots && res.data.allowedRoots.length) {
                    var root = res.data.allowedRoots[0];
                    if (!$("#repo-ops-path").val()) {
                        $("#repo-ops-path").attr("placeholder", root + "/server0/...");
                    }
                }
            }
        }).fail(function () {
            // Servlet missing or core bundle not installed — keep defaults
        });
    });
    }

    function start() {
        var $ = window.jQuery;
        if ($) {
            boot($);
            return;
        }
        document.addEventListener("DOMContentLoaded", function () {
            if (window.jQuery) {
                boot(window.jQuery);
            }
        });
    }

    start();
})(window, document);