"use client";

import { motion } from "framer-motion";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Bot,
  Shield,
  Users,
  TrendingUp,
  Activity,
  Globe,
  Zap,
  MessageSquare,
} from "lucide-react";

const stats = [
  {
    title: "Active Agents",
    value: "12",
    change: "+2",
    icon: Bot,
    color: "from-violet-500 to-purple-500",
  },
  {
    title: "Security Audits",
    value: "47",
    change: "+5",
    icon: Shield,
    color: "from-emerald-500 to-teal-500",
  },
  {
    title: "Social Posts",
    value: "1.2K",
    change: "+23%",
    icon: Globe,
    color: "from-blue-500 to-cyan-500",
  },
  {
    title: "Active Clients",
    value: "28",
    change: "+4",
    icon: Users,
    color: "from-orange-500 to-amber-500",
  },
];

const recentActivity = [
  { action: "Security audit completed", target: "myvotegh.com", time: "2 min ago", type: "security" },
  { action: "Agent deployed", target: "Twitter Bot #3", time: "5 min ago", type: "agent" },
  { action: "New client registered", target: "Acme Corp", time: "12 min ago", type: "client" },
  { action: "Social post published", target: "Twitter - Security Tips", time: "1 hour ago", type: "social" },
];

const activeAgents = [
  { name: "Twitter Growth Bot", status: "Running", uptime: "99.9%", type: "Social" },
  { name: "Security Scanner", status: "Idle", uptime: "98.5%", type: "Security" },
  { name: "WhatsApp Manager", status: "Running", uptime: "99.1%", type: "Messaging" },
  { name: "Content Scheduler", status: "Running", uptime: "99.7%", type: "Automation" },
];

export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-white">Dashboard</h1>
          <p className="text-slate-400 mt-1">Welcome back, Mavros. Here's what's happening.</p>
        </div>
        <Badge className="bg-violet-500/20 text-violet-400 border-violet-500/30">
          <Activity className="w-3 h-3 mr-1" />
          Live
        </Badge>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="bg-slate-900/50 border-slate-800 hover:border-slate-700 transition-colors">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-slate-400">
                  {stat.title}
                </CardTitle>
                <div className={`p-2 rounded-lg bg-gradient-to-br ${stat.color}`}>
                  <stat.icon className="w-4 h-4 text-white" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-white">{stat.value}</div>
                <p className="text-xs text-emerald-400 mt-1 flex items-center">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  {stat.change} this week
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Active Agents */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Zap className="w-5 h-5 text-violet-400" />
                Active Agents
              </CardTitle>
              <CardDescription className="text-slate-400">
                Your currently running automation agents
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {activeAgents.map((agent, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 rounded-lg bg-slate-800/50 hover:bg-slate-800 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-2 h-2 rounded-full ${agent.status === "Running" ? "bg-emerald-400" : "bg-amber-400"}`} />
                      <div>
                        <p className="text-white font-medium">{agent.name}</p>
                        <p className="text-slate-400 text-sm">{agent.type}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge className={`${agent.status === "Running" ? "bg-emerald-500/20 text-emerald-400" : "bg-amber-500/20 text-amber-400"}`}>
                        {agent.status}
                      </Badge>
                      <p className="text-slate-400 text-xs mt-1">{agent.uptime} uptime</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Activity className="w-5 h-5 text-violet-400" />
                Recent Activity
              </CardTitle>
              <CardDescription className="text-slate-400">
                Latest actions across your systems
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentActivity.map((activity, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 p-3 rounded-lg bg-slate-800/50"
                  >
                    <div className={`w-2 h-2 rounded-full mt-2 ${
                      activity.type === "security" ? "bg-emerald-400" :
                      activity.type === "agent" ? "bg-violet-400" :
                      activity.type === "client" ? "bg-blue-400" :
                      "bg-orange-400"
                    }`} />
                    <div className="flex-1">
                      <p className="text-white text-sm">{activity.action}</p>
                      <p className="text-slate-400 text-sm">{activity.target}</p>
                    </div>
                    <span className="text-slate-500 text-xs">{activity.time}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
