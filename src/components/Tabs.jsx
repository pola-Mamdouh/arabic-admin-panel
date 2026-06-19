import { useState } from 'react';

export default function Tabs({ tabs }) {
  const [activeTab, setActiveTab] = useState(tabs[0]?.id);

  return (
    <div className="c-tabs">
      <div className="c-tabs__control">
        {tabs.map((tab) => (
          <span
            key={tab.id}
            className={`c-tabs__tab${activeTab === tab.id ? ' is-active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </span>
        ))}
      </div>
      <div className="c-tabs__content">
        {tabs.map((tab) => (
          <div
            key={tab.id}
            className={`c-tabs__tabarea${activeTab === tab.id ? ' is-active' : ''}`}
          >
            {tab.content}
          </div>
        ))}
      </div>
    </div>
  );
}
