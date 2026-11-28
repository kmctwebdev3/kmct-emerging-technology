'use client'

import React from 'react'
import Link from 'next/link'
import { FiUsers, FiFolder, FiZap, FiArrowUpRight, FiCheckCircle, FiShield, FiMail } from 'react-icons/fi'

export const DashboardWelcome: React.FC = () => {
  return (
    <div className="ki2c-dashboard-welcome">
      {/* Top Banner Overview */}
      <div className="ki2c-welcome-card">
        <div className="ki2c-welcome-header">
          <div className="ki2c-welcome-pill-badge">
            <FiCheckCircle className="ki2c-badge-icon" />
            <span>KMCT ADMIN DASHBOARD</span>
          </div>
          <h2 className="ki2c-welcome-title">Project Management Overview</h2>
          <p className="ki2c-welcome-subtitle">
            Welcome to the KMCT College of Engineering admin suite. Manage collections, media assets, academic departments, inbound enquiries, and statutory grievance cells from your central hub.
          </p>
        </div>

        <div className="ki2c-quick-actions">
          <Link href="/admin/collections/users" className="ki2c-action-btn ki2c-btn-dark">
            <FiUsers className="ki2c-btn-react-icon" />
            <span>Manage Users</span>
          </Link>
          <Link href="/admin/collections/media" className="ki2c-action-btn ki2c-btn-pill">
            <FiFolder className="ki2c-btn-react-icon" />
            <span>Media Library</span>
          </Link>
          <Link href="/admin/collections/contact-enquiries" className="ki2c-action-btn ki2c-btn-pill">
            <FiMail className="ki2c-btn-react-icon" />
            <span>Enquiries</span>
          </Link>
          <Link href="/admin/collections/grievances" className="ki2c-action-btn ki2c-btn-pill">
            <FiShield className="ki2c-btn-react-icon" />
            <span>Grievances</span>
          </Link>
          <div className="ki2c-status-badge">
            <span className="ki2c-status-dot"></span>
            <span>System Operational</span>
          </div>
        </div>
      </div>

      {/* Cognify Overview Cards Grid */}
      <div className="ki2c-cognify-grid">
        <div className="ki2c-stat-card">
          <div className="ki2c-stat-header">
            <div className="ki2c-stat-icon ki2c-icon-green">
              <FiFolder />
            </div>
            <div className="ki2c-stat-arrow">
              <FiArrowUpRight />
            </div>
          </div>
          <div className="ki2c-stat-label">Active Media</div>
          <div className="ki2c-stat-value">System Assets</div>
          <div className="ki2c-stat-footer">
            <span className="ki2c-tag-pill ki2c-tag-green">Ready</span>
            <span className="ki2c-stat-subtext">Dynamic Storage</span>
          </div>
        </div>

        <div className="ki2c-stat-card">
          <div className="ki2c-stat-header">
            <div className="ki2c-stat-icon ki2c-icon-blue">
              <FiUsers />
            </div>
            <div className="ki2c-stat-arrow">
              <FiArrowUpRight />
            </div>
          </div>
          <div className="ki2c-stat-label">User Accounts</div>
          <div className="ki2c-stat-value">Admin Users</div>
          <div className="ki2c-stat-footer">
            <span className="ki2c-tag-pill ki2c-tag-blue">Active</span>
            <span className="ki2c-stat-subtext">Role Access</span>
          </div>
        </div>

        <Link href="/admin/collections/contact-enquiries" style={{ textDecoration: 'none', color: 'inherit' }}>
          <div className="ki2c-stat-card">
            <div className="ki2c-stat-header">
              <div className="ki2c-stat-icon ki2c-icon-purple">
                <FiMail />
              </div>
              <div className="ki2c-stat-arrow">
                <FiArrowUpRight />
              </div>
            </div>
            <div className="ki2c-stat-label">Contact Enquiries</div>
            <div className="ki2c-stat-value">Inbound Leads</div>
            <div className="ki2c-stat-footer">
              <span className="ki2c-tag-pill ki2c-tag-purple">Active</span>
              <span className="ki2c-stat-subtext">Admissions &amp; General</span>
            </div>
          </div>
        </Link>

        <Link href="/admin/collections/grievances" style={{ textDecoration: 'none', color: 'inherit' }}>
          <div className="ki2c-stat-card">
            <div className="ki2c-stat-header">
              <div className="ki2c-stat-icon ki2c-icon-amber">
                <FiShield />
              </div>
              <div className="ki2c-stat-arrow">
                <FiArrowUpRight />
              </div>
            </div>
            <div className="ki2c-stat-label">Grievance Portal</div>
            <div className="ki2c-stat-value">Redressal Cell</div>
            <div className="ki2c-stat-footer">
              <span className="ki2c-tag-pill ki2c-tag-amber">Statutory</span>
              <span className="ki2c-stat-subtext">AICTE &amp; POSH</span>
            </div>
          </div>
        </Link>

        <div className="ki2c-stat-card">
          <div className="ki2c-stat-header">
            <div className="ki2c-stat-icon ki2c-icon-pink">
              <FiZap />
            </div>
            <div className="ki2c-stat-arrow">
              <FiArrowUpRight />
            </div>
          </div>
          <div className="ki2c-stat-label">CMS Status</div>
          <div className="ki2c-stat-value">Payload 3.x</div>
          <div className="ki2c-stat-footer">
            <span className="ki2c-tag-pill ki2c-tag-pink">Healthy</span>
            <span className="ki2c-stat-subtext">App Router</span>
          </div>
        </div>
      </div>
    </div>
  )
}


export default DashboardWelcome
