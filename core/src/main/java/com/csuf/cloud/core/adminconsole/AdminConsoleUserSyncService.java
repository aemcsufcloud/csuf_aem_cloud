package com.csuf.cloud.core.adminconsole;

import java.util.List;

import com.google.gson.JsonObject;

public interface AdminConsoleUserSyncService {

    AdminConsoleUserSyncResult syncFromAdminConsole(boolean dryRun, Integer limit);

    AdminConsoleUserSyncResult syncFullGroupFromAdminConsole(boolean dryRun, Integer limit);

    AdminConsoleUserSyncResult syncFullGroupFromAdminConsole(boolean dryRun, Integer limit, Integer start, Integer end);

    AdminConsoleUserSyncResult syncSingleUserFromAdminConsole(boolean dryRun, String email);

    AdminConsoleUserSyncResult syncFromPayload(List<JsonObject> umapiUsers, boolean dryRun);
}