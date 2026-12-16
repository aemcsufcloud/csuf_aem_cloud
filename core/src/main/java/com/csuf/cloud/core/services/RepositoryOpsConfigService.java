package com.csuf.cloud.core.services;

public interface RepositoryOpsConfigService {

	boolean isEnabled();

	String[] getAllowedPathPrefixes();

	String[] getAuthorizedGroups();

	String[] getEditablePropertyNames();

	boolean isAllowAllPropertiesOnAllowedPaths();

	boolean isAllowAddNewProperties();

	String[] getProtectedPropertyPrefixes();

	boolean isAllowDeleteProperty();

	boolean isSyncAssigneeToTaskDetails();

	int getBrowseMaxChildren();

	boolean isAuditLogEnabled();

	boolean isAllowAddNode();

	boolean isAllowDeleteNode();

	int getMinPathDepthForNodeDelete();

	String[] getAllowedPrimaryTypesForAdd();
}