"use client";

import { useState } from "react";
import {
  CalendarDays,
  Check,
  X,
  Clock,
  Mail,
  User,
  ChevronLeft,
  ChevronRight,
  Calendar,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type BookingStatus = "pending" | "confirmed" | "completed";

interface Booking {
  id: number;
  name: string;
  email: string;
  date: string;
  service: string;
  message: string;
  status: BookingStatus;
}

const initialBookings: Booking[] = [
  {
    id: 1,
    name: "张明",
    email: "zhangming@example.com",
    date: "2026-06-10",
    service: "网站开发",
    message: "需要开发一个企业官网，约 20 个页面，包含中英文版本",
    status: "pending",
  },
  {
    id: 2,
    name: "李薇",
    email: "liwei@example.com",
    date: "2026-06-12",
    service: "UI/UX 设计",
    message: "需要为移动端 App 进行 UI 设计，目标用户为年轻群体",
    status: "confirmed",
  },
  {
    id: 3,
    name: "王浩",
    email: "wanghao@example.com",
    date: "2026-06-08",
    service: "技术咨询",
    message: "关于微服务架构的技术选型咨询",
    status: "completed",
  },
  {
    id: 4,
    name: "陈静",
    email: "chenjing@example.com",
    date: "2026-06-15",
    service: "移动应用",
    message: "开发一个健康管理 App，需要 iOS 和 Android 双端",
    status: "pending",
  },
  {
    id: 5,
    name: "刘强",
    email: "liuqiang@example.com",
    date: "2026-06-18",
    service: "网站开发",
    message: "电商平台开发，需要集成支付功能",
    status: "pending",
  },
];

const statusConfig: Record<BookingStatus, { label: string; color: string }> = {
  pending: { label: "待确认", color: "bg-yellow-500/10 text-yellow-600 dark:text-yellow-400" },
  confirmed: { label: "已确认", color: "bg-blue-500/10 text-blue-600 dark:text-blue-400" },
  completed: { label: "已完成", color: "bg-green-500/10 text-green-600 dark:text-green-400" },
};

export default function BookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>(initialBookings);
  const [filter, setFilter] = useState<string>("all");

  const updateStatus = (id: number, newStatus: BookingStatus) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status: newStatus } : b))
    );
  };

  const filtered = bookings.filter(
    (b) => filter === "all" || b.status === filter
  );

  const totalBookings = bookings.length;
  const monthlyBookings = bookings.filter((b) => b.date.startsWith("2026-06")).length;
  const completedBookings = bookings.filter((b) => b.status === "completed").length;
  const completionRate = totalBookings > 0 ? Math.round((completedBookings / totalBookings) * 100) : 0;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">预约管理</h1>
        <p className="text-sm text-muted-foreground mt-1">管理和跟踪客户预约</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="border-border/50">
          <CardContent className="p-5 flex items-center gap-4">
            <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
              <CalendarDays className="h-6 w-6 text-primary" />
            </div>
            <div>
              <div className="text-2xl font-bold">{totalBookings}</div>
              <p className="text-sm text-muted-foreground">总预约</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border/50">
          <CardContent className="p-5 flex items-center gap-4">
            <div className="h-12 w-12 rounded-lg bg-blue-500/10 flex items-center justify-center">
              <Calendar className="h-6 w-6 text-blue-500" />
            </div>
            <div>
              <div className="text-2xl font-bold">{monthlyBookings}</div>
              <p className="text-sm text-muted-foreground">本月预约</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border/50">
          <CardContent className="p-5 flex items-center gap-4">
            <div className="h-12 w-12 rounded-lg bg-green-500/10 flex items-center justify-center">
              <Check className="h-6 w-6 text-green-500" />
            </div>
            <div>
              <div className="text-2xl font-bold">{completionRate}%</div>
              <p className="text-sm text-muted-foreground">完成率</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filter */}
      <div className="flex items-center gap-3">
        <Select value={filter} onValueChange={(v) => setFilter(v || "all")}>
          <SelectTrigger className="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">全部状态</SelectItem>
            <SelectItem value="pending">待确认</SelectItem>
            <SelectItem value="confirmed">已确认</SelectItem>
            <SelectItem value="completed">已完成</SelectItem>
          </SelectContent>
        </Select>
        <span className="text-sm text-muted-foreground">
          {filtered.length} 条记录
        </span>
      </div>

      {/* Bookings list */}
      <div className="space-y-4">
        {filtered.map((booking) => (
          <Card key={booking.id} className="border-border/50">
            <CardContent className="p-5">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-bold">{booking.name}</h3>
                    <Badge className={statusConfig[booking.status].color}>
                      {statusConfig[booking.status].label}
                    </Badge>
                  </div>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-2">
                    <span className="flex items-center gap-1">
                      <Mail className="h-3.5 w-3.5" /> {booking.email}
                    </span>
                    <span className="flex items-center gap-1">
                      <CalendarDays className="h-3.5 w-3.5" /> {booking.date}
                    </span>
                    <Badge variant="outline" className="text-xs">{booking.service}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{booking.message}</p>
                </div>

                {booking.status === "pending" && (
                  <div className="flex gap-2 flex-shrink-0">
                    <Button
                      size="sm"
                      onClick={() => updateStatus(booking.id, "confirmed")}
                    >
                      <Check className="mr-1 h-3.5 w-3.5" /> 确认
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => updateStatus(booking.id, "completed")}
                      className="text-destructive hover:text-destructive"
                    >
                      <X className="mr-1 h-3.5 w-3.5" /> 拒绝
                    </Button>
                  </div>
                )}
                {booking.status === "confirmed" && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => updateStatus(booking.id, "completed")}
                  >
                    标记完成
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
