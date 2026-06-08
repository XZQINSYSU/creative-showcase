"use client";

import {
  FolderOpen,
  FileText,
  Eye,
  CalendarDays,
  ArrowUpRight,
  TrendingUp,
  Clock,
  Zap,
  PenTool,
  BarChart3,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";

const stats = [
  {
    label: "作品数量",
    value: "6",
    icon: FolderOpen,
    change: "+2 本月",
    color: "text-blue-500",
    bg: "bg-blue-500/10",
  },
  {
    label: "博客文章",
    value: "12",
    icon: FileText,
    change: "+3 本月",
    color: "text-purple-500",
    bg: "bg-purple-500/10",
  },
  {
    label: "总浏览量",
    value: "8,432",
    icon: Eye,
    change: "+12% 较上月",
    color: "text-emerald-500",
    bg: "bg-emerald-500/10",
  },
  {
    label: "预约数",
    value: "23",
    icon: CalendarDays,
    change: "+5 本月",
    color: "text-orange-500",
    bg: "bg-orange-500/10",
  },
];

const recentActivity = [
  { time: "2 小时前", action: "新预约", detail: "张明预约了网站开发咨询", icon: CalendarDays },
  { time: "5 小时前", action: "文章发布", detail: "《React 18 并发模式完全指南》已发布", icon: PenTool },
  { time: "1 天前", action: "作品更新", detail: "FlowBoard v2.0 已上线", icon: FolderOpen },
  { time: "2 天前", action: "数据更新", detail: "本月浏览量突破 8000", icon: BarChart3 },
  { time: "3 天前", action: "新预约", detail: "李薇预约了 UI/UX 设计咨询", icon: CalendarDays },
];

const quickActions = [
  { label: "新建作品", href: "/dashboard/works", icon: FolderOpen },
  { label: "写文章", href: "/dashboard/editor", icon: PenTool },
  { label: "查看预约", href: "/dashboard/bookings", icon: CalendarDays },
  { label: "数据分析", href: "/dashboard/analytics", icon: BarChart3 },
];

export default function DashboardPage() {
  const today = new Date().toLocaleDateString("zh-CN", {
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "long",
  });

  return (
    <div className="space-y-6">
      {/* Welcome banner */}
      <div className="rounded-xl bg-gradient-to-r from-primary/10 via-teal-500/10 to-emerald-500/10 border border-primary/20 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold mb-1">
              欢迎回来，李文 👋
            </h1>
            <p className="text-muted-foreground">{today}</p>
          </div>
          <div className="hidden sm:flex items-center gap-2">
            {quickActions.map((action) => {
              const Icon = action.icon;
              return (
                <Button key={action.label} variant="outline" size="sm" render={<Link href={action.href} />}>
                    <Icon className="mr-1.5 h-3.5 w-3.5" />
                    {action.label}
                </Button>
              );
            })}
          </div>
        </div>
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
                    <TrendingUp className="mr-1 h-3 w-3" />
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

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent activity */}
        <Card className="lg:col-span-2 border-border/50">
          <CardHeader>
            <CardTitle className="text-lg">最近活动</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity, i) => {
                const Icon = activity.icon;
                return (
                  <div key={i}>
                    <div className="flex items-start gap-3">
                      <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Icon className="h-4 w-4 text-muted-foreground" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-0.5">
                          <span className="text-sm font-medium">{activity.action}</span>
                          <span className="text-xs text-muted-foreground">{activity.time}</span>
                        </div>
                        <p className="text-sm text-muted-foreground">{activity.detail}</p>
                      </div>
                    </div>
                    {i < recentActivity.length - 1 && (
                      <Separator className="my-3 ml-11" />
                    )}
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Quick stats card */}
        <Card className="border-border/50">
          <CardHeader>
            <CardTitle className="text-lg">本月概览</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">完成率</span>
                <span className="text-sm font-medium">87%</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-primary rounded-full" style={{ width: "87%" }} />
              </div>
            </div>
            <Separator />
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">预约完成</span>
                <span className="text-sm font-medium">20 / 23</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 rounded-full" style={{ width: "87%" }} />
              </div>
            </div>
            <Separator />
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">文章发布</span>
                <span className="text-sm font-medium">3 / 4</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-purple-500 rounded-full" style={{ width: "75%" }} />
              </div>
            </div>
            <Separator />
            <div className="pt-2">
              <Button variant="outline" className="w-full" render={<Link href="/dashboard/analytics" />}>
                  查看详细分析 <ArrowUpRight className="ml-1.5 h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
