import React, { useEffect, useState } from 'react';
import { Users, PawPrint, Calendar, Heart } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { dashboardService } from '../services/api';

export default function Dashboard() {

  const [stats, setStats] = useState([]);
  const [loading, setLoading] = useState(true);

  const chartData = [
    { name: 'Mon', value: 400 },
    { name: 'Tue', value: 300 },
    { name: 'Wed', value: 600 },
    { name: 'Thu', value: 800 },
    { name: 'Fri', value: 500 },
    { name: 'Sat', value: 900 },
    { name: 'Sun', value: 700 },
  ];

  useEffect(() => {

    const fetchStats = async () => {
      try {

        const data = await dashboardService.getStats();

        setStats([
          {
            title: 'Total Users',
            value: (data.users || 0).toLocaleString('en-IN'),
            icon: Users,
            color: 'text-blue-600',
            bg: 'bg-blue-100'
          },
          {
            title: 'Registered Pets',
            value: (data.pets || 0).toLocaleString('en-IN'),
            icon: PawPrint,
            color: 'text-primary-600',
            bg: 'bg-primary-100'
          },
          {
            title: 'Appointments',
            value: (data.appointments || 0).toLocaleString('en-IN'),
            icon: Calendar,
            color: 'text-purple-600',
            bg: 'bg-purple-100'
          },
          {
            title: 'Store Activity',
            value: '₹' + ((data.pets || 0) * 1500).toLocaleString('en-IN'),
            icon: Heart,
            color: 'text-rose-600',
            bg: 'bg-rose-100'
          }
        ]);

      } catch (error) {

        console.error('Dashboard fetch error:', error);

      } finally {

        setLoading(false);

      }
    };

    fetchStats();

  }, []);

  const handleGenerateReport = async () => {

    try {

      const res = await dashboardService.generateReport();
      const reportData = res.data;

      const blob = new Blob(
        [JSON.stringify(reportData, null, 2)],
        { type: 'application/json' }
      );

      const url = window.URL.createObjectURL(blob);

      const link = document.createElement('a');

      link.href = url;

      link.setAttribute(
        'download',
        `PetCare_Report_${new Date().toLocaleDateString()}.json`
      );

      document.body.appendChild(link);

      link.click();

      link.remove();

      alert('Report downloaded successfully');

    } catch {

      alert('Failed to generate report');

    }

  };

  return (

    <div className="space-y-8 animate-fade-in">

      {/* Header */}

      <div className="flex justify-between items-center glass p-6 rounded-2xl">

        <div>

          <h1 className="text-2xl font-bold text-slate-800">
            Hello, Admin 👋
          </h1>

          <p className="text-slate-500 mt-1">
            Here's what's happening in PetCare today.
          </p>

        </div>

        <button
          onClick={handleGenerateReport}
          className="btn-primary px-6 py-2.5 rounded-xl"
        >
          Generate Report
        </button>

      </div>


      {/* Stats */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

        {loading
          ? [...Array(4)].map((_, i) => (
              <div
                key={i}
                className="glass p-6 rounded-2xl animate-pulse-soft"
              >
                Loading...
              </div>
            ))
          : stats.map((stat, index) => (

              <div
                key={index}
                className="glass p-6 rounded-2xl flex items-center gap-4 card-hover"
              >

                <div className={`w-14 h-14 rounded-2xl ${stat.bg} flex items-center justify-center`}>

                  <stat.icon className={`w-7 h-7 ${stat.color}`} />

                </div>

                <div>

                  <p className="text-slate-500 font-medium">
                    {stat.title}
                  </p>

                  <h3 className="text-2xl font-bold text-slate-800">
                    {stat.value}
                  </h3>

                </div>

              </div>

            ))
        }

      </div>


      {/* Charts */}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        <div className="lg:col-span-2 glass p-6 rounded-2xl">

          <h3 className="text-lg font-bold text-slate-800 mb-6">
            Activity Timeline
          </h3>

          <div className="h-80">

            <ResponsiveContainer width="100%" height="100%">

              <AreaChart data={chartData}>

                <defs>

                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">

                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3}/>

                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>

                  </linearGradient>

                </defs>

                <XAxis dataKey="name" stroke="#94a3b8" tickLine={false} axisLine={false} />

                <YAxis stroke="#94a3b8" tickLine={false} axisLine={false} />

                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />

                <Tooltip
                  contentStyle={{
                    borderRadius: '12px',
                    border: 'none',
                    boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'
                  }}
                />

                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="#22c55e"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#colorValue)"
                />

              </AreaChart>

            </ResponsiveContainer>

          </div>

        </div>


        {/* Recent Activities */}

        <div className="glass p-6 rounded-2xl">

          <h3 className="text-lg font-bold text-slate-800 mb-6">
            Recent Activities
          </h3>

          <div className="space-y-6">

            {[1,2,3,4,5].map((i) => (

              <div
                key={i}
                className="flex gap-4 items-start relative
                before:absolute before:inset-y-0 before:left-[3px]
                before:w-[2px] before:bg-slate-100
                last:before:hidden"
              >

                <div className="w-2 h-2 rounded-full bg-primary-500 mt-2 ring-4 ring-primary-100 flex-shrink-0 relative z-10"></div>

                <div>

                  <p className="text-sm font-medium text-slate-800">
                    New pet registered
                  </p>

                  <p className="text-xs text-slate-500 mt-1">
                    Buddy (Golden Retriever) joined 2h ago
                  </p>

                </div>

              </div>

            ))}

          </div>

        </div>

      </div>

    </div>

  );

}