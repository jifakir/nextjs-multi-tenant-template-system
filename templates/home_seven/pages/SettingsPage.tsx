// templates/home_seven/pages/SettingsPage.tsx - Settings page component

import React from 'react';
import { Tenant } from '@/lib/tenant';
import styles from '../HomeSevenTemplate.module.css';

interface SettingsPageProps {
  tenant: Tenant;
}

export default function SettingsPage({ tenant }: SettingsPageProps) {
  return (
    <section className={styles.pageContent}>
      <div className={styles.pageContainer}>
        <h1 className={styles.pageTitle}>Settings</h1>
        <div className={styles.settingsContainer}>
          <div className={styles.settingsSection}>
            <h2>Account Settings</h2>
            <div className={styles.settingItem}>
              <label>Username</label>
              <input type="text" value={tenant.username} readOnly />
            </div>
            <div className={styles.settingItem}>
              <label>Theme</label>
              <input type="text" value={tenant.theme} readOnly />
            </div>
          </div>
          <div className={styles.settingsSection}>
            <h2>Preferences</h2>
            <div className={styles.settingItem}>
              <label>
                <input type="checkbox" /> Enable notifications
              </label>
            </div>
            <div className={styles.settingItem}>
              <label>
                <input type="checkbox" /> Email updates
              </label>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

