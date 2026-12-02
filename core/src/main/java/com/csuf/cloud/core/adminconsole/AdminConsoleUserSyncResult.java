package com.csuf.cloud.core.adminconsole;

import java.util.ArrayList;
import java.util.List;

public class AdminConsoleUserSyncResult {

    private boolean dryRun;
    private int fetched;
    private int created;
    private int updated;
    private int skipped;
    private int addedToGroup;
    private int errors;
    private final List<String> messages = new ArrayList<>();

    public boolean isDryRun() {
        return dryRun;
    }

    public void setDryRun(boolean dryRun) {
        this.dryRun = dryRun;
    }

    public int getFetched() {
        return fetched;
    }

    public void setFetched(int fetched) {
        this.fetched = fetched;
    }

    public int getCreated() {
        return created;
    }

    public void incrementCreated() {
        created++;
    }

    public int getUpdated() {
        return updated;
    }

    public void incrementUpdated() {
        updated++;
    }

    public int getSkipped() {
        return skipped;
    }

    public void incrementSkipped() {
        skipped++;
    }

    public int getAddedToGroup() {
        return addedToGroup;
    }

    public void incrementAddedToGroup() {
        addedToGroup++;
    }

    public int getErrors() {
        return errors;
    }

    public void incrementErrors() {
        errors++;
    }

    public List<String> getMessages() {
        return messages;
    }

    public void addMessage(String message) {
        messages.add(message);
    }
}