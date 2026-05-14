// Profile Management System

class ProfileManager {
  static storageGet(key, callback) {
    if (globalThis.chrome?.storage?.sync) {
      chrome.storage.sync.get(key, callback);
      return;
    }

    const value = localStorage.getItem(key);
    callback({ [key]: value ? JSON.parse(value) : undefined });
  }

  static storageSet(items, callback = () => {}) {
    if (globalThis.chrome?.storage?.sync) {
      chrome.storage.sync.set(items, callback);
      return;
    }

    for (const [key, value] of Object.entries(items)) {
      localStorage.setItem(key, JSON.stringify(value));
    }
    callback();
  }

  static storageRemove(key, callback = () => {}) {
    if (globalThis.chrome?.storage?.sync) {
      chrome.storage.sync.remove(key, callback);
      return;
    }

    localStorage.removeItem(key);
    callback();
  }

  static async getProfiles() {
    return new Promise((resolve) => {
      this.storageGet("profiles", ({ profiles }) => {
        resolve(profiles || {});
      });
    });
  }

  static async getCurrentProfileId() {
    return new Promise((resolve) => {
      this.storageGet("currentProfileId", ({ currentProfileId }) => {
        resolve(currentProfileId || null);
      });
    });
  }

  static async getCurrentProfile() {
    const profileId = await this.getCurrentProfileId();
    if (!profileId) return null;

    const profiles = await this.getProfiles();
    return profiles[profileId] || null;
  }

  static async setCurrentProfile(profileId) {
    return new Promise((resolve) => {
      this.storageSet({ currentProfileId: profileId }, resolve);
    });
  }

  static async createProfile(name, data = {}) {
    const profiles = await this.getProfiles();
    const profileId = `profile_${Date.now()}`;

    profiles[profileId] = {
      id: profileId,
      name: name,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      data: data,
      fieldMappings: {}, // Custom field mappings for this profile
    };

    return new Promise((resolve) => {
      this.storageSet({ profiles }, () => {
        resolve(profileId);
      });
    });
  }

  static async updateProfile(profileId, name = null, data = null) {
    const profiles = await this.getProfiles();

    if (!profiles[profileId]) {
      throw new Error("Profile not found");
    }

    if (name !== null) {
      profiles[profileId].name = name;
    }

    if (data !== null) {
      profiles[profileId].data = { ...data };
    }

    profiles[profileId].updatedAt = Date.now();

    return new Promise((resolve) => {
      this.storageSet({ profiles }, () => {
        resolve(profiles[profileId]);
      });
    });
  }

  static async deleteProfile(profileId) {
    const profiles = await this.getProfiles();

    if (!profiles[profileId]) {
      throw new Error("Profile not found");
    }

    delete profiles[profileId];

    const currentProfileId = await this.getCurrentProfileId();
    if (currentProfileId === profileId) {
      const remainingProfiles = Object.keys(profiles);
      const newCurrentId = remainingProfiles[0] || null;
      await this.setCurrentProfile(newCurrentId);
    }

    return new Promise((resolve) => {
      this.storageSet({ profiles }, resolve);
    });
  }

  static async addFieldMapping(profileId, siteFieldName, profileFieldKey) {
    const profiles = await this.getProfiles();

    if (!profiles[profileId]) {
      throw new Error("Profile not found");
    }

    if (!profiles[profileId].fieldMappings) {
      profiles[profileId].fieldMappings = {};
    }

    profiles[profileId].fieldMappings[siteFieldName] = profileFieldKey;
    profiles[profileId].updatedAt = Date.now();

    return new Promise((resolve) => {
      this.storageSet({ profiles }, resolve);
    });
  }

  static async deleteFieldMapping(profileId, siteFieldName) {
    const profiles = await this.getProfiles();

    if (!profiles[profileId]) {
      throw new Error("Profile not found");
    }

    if (profiles[profileId].fieldMappings) {
      delete profiles[profileId].fieldMappings[siteFieldName];
    }

    profiles[profileId].updatedAt = Date.now();

    return new Promise((resolve) => {
      this.storageSet({ profiles }, resolve);
    });
  }

  static async getFieldMappings(profileId) {
    const profiles = await this.getProfiles();

    if (!profiles[profileId]) {
      throw new Error("Profile not found");
    }

    return profiles[profileId].fieldMappings || {};
  }

  static async listProfiles() {
    const profiles = await this.getProfiles();
    return Object.values(profiles).map((p) => ({
      id: p.id,
      name: p.name,
      createdAt: p.createdAt,
      updatedAt: p.updatedAt,
    }));
  }

  // Migrate old single profile to new format
  static async migrateOldProfile() {
    return new Promise((resolve) => {
      this.storageGet("profile", async ({ profile }) => {
        if (profile && Object.keys(profile).length > 0) {
          const profileId = await this.createProfile(
            "Default Profile",
            profile,
          );
          await this.setCurrentProfile(profileId);

          // Remove old profile
          this.storageRemove("profile", resolve);
        } else {
          resolve();
        }
      });
    });
  }
}
