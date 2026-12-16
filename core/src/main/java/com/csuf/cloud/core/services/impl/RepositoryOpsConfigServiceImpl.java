package com.csuf.cloud.core.services.impl;

import org.osgi.framework.Constants;
import org.osgi.service.component.annotations.Activate;
import org.osgi.service.component.annotations.Component;
import org.osgi.service.component.annotations.Modified;
import org.osgi.service.metatype.annotations.Designate;

import com.csuf.cloud.core.config.RepositoryOpsConfig;
import com.csuf.cloud.core.services.RepositoryOpsConfigService;

@Component(service = RepositoryOpsConfigService.class, immediate = true, property = {
		Constants.SERVICE_DESCRIPTION + "=Repository Operations Config Service" })
@Designate(ocd = RepositoryOpsConfig.class)
public class RepositoryOpsConfigServiceImpl implements RepositoryOpsConfigService {

	private RepositoryOpsConfig config;

	@Activate
	@Modified
	protected void activate(RepositoryOpsConfig config) {
		this.config = config;
	}

	@Override
	public boolean isEnabled() {
		return config.enabled();
	}

	@Override
	public String[] getAllowedPathPrefixes() {
		return config.allowedPathPrefixes();
	}

	@Override
	public String[] getAuthorizedGroups() {
		return config.authorizedGroups();
	}

	@Override
	public String[] getEditablePropertyNames() {
		return config.editablePropertyNames();
	}

	@Override
	public boolean isAllowAllPropertiesOnAllowedPaths() {
		return config.allowAllPropertiesOnAllowedPaths();
	}

	@Override
	public boolean isAllowAddNewProperties() {
		return config.allowAddNewProperties();
	}

	@Override
	public String[] getProtectedPropertyPrefixes() {
		return config.protectedPropertyPrefixes();
	}

	@Override
	public boolean isAllowDeleteProperty() {
		return config.allowDeleteProperty();
	}

	@Override
	public boolean isSyncAssigneeToTaskDetails() {
		return config.syncAssigneeToTaskDetails();
	}

	@Override
	public int getBrowseMaxChildren() {
		return config.browseMaxChildren();
	}

	@Override
	public boolean isAuditLogEnabled() {
		return config.auditLogEnabled();
	}

	@Override
	public boolean isAllowAddNode() {
		return config.allowAddNode();
	}

	@Override
	public boolean isAllowDeleteNode() {
		return config.allowDeleteNode();
	}

	@Override
	public int getMinPathDepthForNodeDelete() {
		return config.minPathDepthForNodeDelete();
	}

	@Override
	public String[] getAllowedPrimaryTypesForAdd() {
		return config.allowedPrimaryTypesForAdd();
	}
}