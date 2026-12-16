package com.csuf.cloud.core.config;

import org.osgi.service.metatype.annotations.AttributeDefinition;
import org.osgi.service.metatype.annotations.AttributeType;
import org.osgi.service.metatype.annotations.ObjectClassDefinition;

/**
 * Scoped repository operations (CRXDE-like) for workflow and other allowlisted paths.
 */
@ObjectClassDefinition(name = "CSUF Repository Operations Configuration",
		description = "Allowlisted JCR read/update for workflow ops on author/processing tiers")
public @interface RepositoryOpsConfig {

	@AttributeDefinition(name = "Enabled", description = "Turn off on publish or when not needed", type = AttributeType.BOOLEAN)
	boolean enabled() default true;

	@AttributeDefinition(name = "Allowed path prefixes",
			description = "Only paths starting with one of these prefixes may be read or updated")
	String[] allowedPathPrefixes() default { "/var/workflow/instances" };

	@AttributeDefinition(name = "Authorized groups",
			description = "User must be member of at least one group (or administrators)")
	String[] authorizedGroups() default { "administrators" };

	@AttributeDefinition(name = "Editable property names",
			description = "If non-empty, only these property names may be set. Empty = any except protected prefixes.")
	String[] editablePropertyNames() default {
			"bccEmail", "managerEmail", "managerUserID", "timeKeeperEmail", "timeKeeperUserID",
			"RequestorEmail", "RequestorUserId", "approvingOfficialUserID", "extendedDesc", "workflowTitle",
			"assignee", "initiator", "stage", "emailSubject", "fromEmail", "empEmail", "emplID",
			"employeeFirstName", "employeeLastName", "SendBackToPreparerFlag" };

	@AttributeDefinition(name = "Allow all properties on allowlisted paths",
			description = "When true, ignores editable property names list (still blocks protected prefixes)")
	boolean allowAllPropertiesOnAllowedPaths() default false;

	@AttributeDefinition(name = "Allow new property names",
			description = "When true, new properties not in the whitelist may be created (CRXDE-style Add)",
			type = AttributeType.BOOLEAN)
	boolean allowAddNewProperties() default true;

	@AttributeDefinition(name = "Protected property prefixes", description = "Properties starting with these cannot be edited")
	String[] protectedPropertyPrefixes() default { "jcr:", "rep:", "cq:replication", "sling:resourceType",
			"sling:vanityPath" };

	@AttributeDefinition(name = "Allow property deletion", type = AttributeType.BOOLEAN)
	boolean allowDeleteProperty() default false;

	@AttributeDefinition(name = "Sync assignee to task_details",
			description = "When assignee is updated on a work item node, call TaskService.updateTaskAssignee")
	boolean syncAssigneeToTaskDetails() default true;

	@AttributeDefinition(name = "Browse max children per node", type = AttributeType.INTEGER)
	int browseMaxChildren() default 200;

	@AttributeDefinition(name = "Audit log enabled", type = AttributeType.BOOLEAN)
	boolean auditLogEnabled() default true;

	@AttributeDefinition(name = "Allow add node", description = "Allow creating child nodes under allowlisted paths",
			type = AttributeType.BOOLEAN)
	boolean allowAddNode() default true;

	@AttributeDefinition(name = "Allow delete node", description = "Allow deleting nodes under allowlisted paths",
			type = AttributeType.BOOLEAN)
	boolean allowDeleteNode() default true;

	@AttributeDefinition(name = "Minimum path depth for node delete",
			description = "Path segment count required to delete a node (blocks workflow instance root)",
			type = AttributeType.INTEGER)
	int minPathDepthForNodeDelete() default 8;

	@AttributeDefinition(name = "Allowed primary types for new nodes",
			description = "Primary types that may be created via add node")
	String[] allowedPrimaryTypesForAdd() default { "nt:unstructured", "nt:file", "nt:folder" };
}