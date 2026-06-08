"use client";

import {
  Eye,
  Users,
  TrendingUp,
  Clock,
  ArrowUpRight,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  Legend,
} from "recharts";

const visitorData = [
  { date: "05/10", visitors: 120 },
  { date: "05/11", visitors: 180 },
  { date: "05/12", visitors: 150 },
  { date: "05/13", visitors: 220 },
  { date: "05/14", visitors: 280 },
  { date: "05/15", visitors: 240 },
  { date: "05/16", visitors: 310 },
  { date: "05/17", visitors: 290 },
  { date: "05/18", visitors: 350 },
  { date: "05/19", visitors: 320 },
  { date: "05/20", visitors: 380 },
  { date: "05/21", visitors: 420 },
  { date: "05/22", visitors: 390 },
  { date: "05/23", visitors: 450 },
  { date: "05/24", visitors: 410 },
  { date: "05/25", visitors: 480 },
  { date: "05/26", visitors: 520 },
  { date: "05/27", visitors: 490 },
  { date: "05/28", visitors: 540 },
  { date: "05/29", visitors: 510 },
  { date: "05/30", visitors: 560 },
  { date: "05/31", visitors: 530 },
  { date: "06/01", visitors: 580 },
  { date: "06/02", visitors: 610 },
  { date: "06/03", visitors: 590 },
  { date: "06/04", visitors: 640 },
  { date: "06/05", visitors: 620 },
  { date: "06/06", visitors: 670 },
  { date: "06/07", visitors: 650 },
  { date: "06/08", visitors: 700 },
];

const sourceData = [
  { name: "直接访问", value: 35, color: "#10b981" },
  { name: "搜索引擎", value: 28, color: "#3b82f6" },
  { name: "社交媒体", value: 18, color: "#8b5cf6" },
  { name: "推荐链接", value: 12, color: "#f59e0b" },
  { name: "其他", value: 7, color: "#6b7280" },
];

const popularPosts = [
  { title: "React 18 并发模式完全指南", views: 1234, change: "+18%" },
  { title: "TypeScript 高级类型技巧", views: 987, change: "+12%" },
  { title: "用 Tailwind CSS 打造设计系统", views: 876, change: "+8%" },
  { title: "AI 如何改变前端开发", views: 765, change: "+15%" },
  { title: "从零搭建高性能 Next.js 应用", views: 654, change: "+6%" },
];

const recentVisitors = [
  { location: "北京", device: "桌面端", time: "2 分钟前", page: "FlowBoard" },
  { location: "上海", device: "移动端", time: "5 分钟前", page: "React 18 指南" },
  { location: "深圳", device: "桌面端", time: "8 分钟前", page: "首页" },
  { location: "杭州", device: "平板", time: "12 分钟前", page: "AI Knowledge Hub" },
  { location: "广州", device: "桌面端", time: "15 分钟前", page: "DataViz Pro" },
  { location: "成都", device: "移动端", time: "18 分钟前", page: "技术博客" },
];

export default function AnalyticsPage() {
  const stats = [
    {
      label: "总浏览量",
      value: "8,432",
      change: "+12%",
      icon: Eye,
      color: "text-blue-500",
      bg: "bg-blue-500/10",
    },
    {
      label: "独立访客",
      value: "3,218",
      change: "+8%",
      icon: Users,
      color: "text-emerald-500",
      bg: "bg-emerald-500/10",
    },
    {
      label: "平均停留时间",
      value: "4:32",
      change: "+15%",
      icon: Clock,
      color: "text-purple-500",
      bg: "bg-purple-500/10",
    },
    {
      label: "跳出率",
      value: "32%",
      change: "-5%",
      icon: TrendingUp,
      color: "text-orange-500",
      bg: "bg-orange-500/10",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">数据分析</h1>
        <p className="text-sm text-muted-foreground mt-1">了解您的作品和内容表现</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label} className="border-border/50">
              <CardContent className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <div className={`h-10 w-10 rounded-lg ${stat.bg} flex items-center justify-center`}>
                    <Icon className={`h-5 w-5 ${stat.color}`} />
                  </div>
                  <Badge variant="secondary" className="text-xs">
                    <ArrowUpRight className="mr-1 h-3 w-3" />
                    {stat.change}
                  </Badge>
                </div>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Line chart - visitors trend */}
        <Card className="lg:col-span-2 border-border/50">
          <CardHeader>
            <CardTitle className="text-lg">访客趋势（30 天）</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={visitorData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis
                  dataKey="date"
                  className="text-xs"
                  tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }}
                />
                <YAxis
                  className="text-xs"
                  tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="visitors"
                  stroke="#10b981"
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 5, fill: "#10b981" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Pie chart - traffic sources */}
        <Card className="border-border/50">
          <CardHeader>
            <CardTitle className="text-lg">流量来源</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={sourceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {sourceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2 mt-4">
              {sourceData.map((source) => (
                <div key={source.name} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: source.color }} />
                    <span className="text-muted-foreground">{source.name}</span>
                  </div>
                  <span className="font-medium">{source.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Popular posts bar chart */}
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle className="text-lg">热门文章排行</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={popularPosts} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
              <XAxis type="number" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} />
              <YAxis
                type="category"
                dataKey="title"
                width={200}
                tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                  fontSize: "12px",
                }}
              />
              <Bar dataKey="views" fill="#10b981" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Recent visitors table */}
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle className="text-lg">最近访客</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>位置</TableHead>
                <TableHead>设备</TableHead>
                <TableHead>访问页面</TableHead>
                <TableHead className="text-right">时间</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentVisitors.map((visitor, i) => (
                <TableRow key={i}>
                  <TableCell className="font-medium">{visitor.location}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="text-xs">{visitor.device}</Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{visitor.page}</TableCell>
                  <TableCell className="text-right text-muted-foreground text-sm">
                    {visitor.time}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
