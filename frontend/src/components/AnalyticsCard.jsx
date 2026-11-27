
import {
  Link2,
  MousePointerClick,
  TrendingUp,
} from "lucide-react";

function AnalyticsCard({ urls = [] }) {
  const totalUrls = urls.length;

  const totalClicks = urls.reduce(
    (total, url) => total + (url.clicks || 0),
    0
  );

  const averageClicks =
    totalUrls > 0
      ? (totalClicks / totalUrls).toFixed(1)
      : 0;

  const stats = [
    {
      title: "Total URLs",
      value: totalUrls,
      icon: Link2,
      description: "Links created",
      className: "stat-blue",
    },
    {
      title: "Total Clicks",
      value: totalClicks,
      icon: MousePointerClick,
      description: "Total link visits",
      className: "stat-purple",
    },
    {
      title: "Average Clicks",
      value: averageClicks,
      icon: TrendingUp,
      description: "Clicks per URL",
      className: "stat-green",
    },
  ];

  return (
    <section className="analytics-grid">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div className="analytics-card" key={stat.title}>
            <div className={`analytics-icon ${stat.className}`}>
              <Icon size={23} />
            </div>

            <div className="analytics-info">
              <p>{stat.title}</p>
              <h3>{stat.value}</h3>
              <span>{stat.description}</span>
            </div>
          </div>
        );
      })}
    </section>
  );
}

export default AnalyticsCard;
