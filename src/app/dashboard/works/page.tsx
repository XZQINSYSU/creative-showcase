"use client";

import { useState } from "react";
import {
  Plus,
  LayoutGrid,
  List,
  MoreHorizontal,
  Pencil,
  Trash2,
  ExternalLink,
  Eye,
  Search,
  FolderOpen,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const works = [
  {
    id: 1,
    name: "FlowBoard",
    description: "智能协作平台",
    tags: ["Next.js", "TypeScript", "Tailwind"],
    status: "published" as const,
    gradient: "from-blue-500 to-purple-600",
    views: 2340,
    updatedAt: "2026-05-18",
  },
  {
    id: 2,
    name: "AI Knowledge Hub",
    description: "知识管理",
    tags: ["Tiptap", "OpenAI", "React"],
    status: "published" as const,
    gradient: "from-emerald-500 to-teal-600",
    views: 1890,
    updatedAt: "2026-05-15",
  },
  {
    id: 3,
    name: "DataViz Pro",
    description: "数据可视化",
    tags: ["D3.js", "Recharts", "WebSocket"],
    status: "published" as const,
    gradient: "from-orange-500 to-red-600",
    views: 1560,
    updatedAt: "2026-05-10",
  },
  {
    id: 4,
    name: "PixelPerfect",
    description: "设计系统",
    tags: ["React", "Storybook", "CSS-in-JS"],
    status: "draft" as const,
    gradient: "from-pink-500 to-purple-600",
    views: 890,
    updatedAt: "2026-05-08",
  },
  {
    id: 5,
    name: "SmartChat",
    description: "AI 聊天助手",
    tags: ["Python", "FastAPI", "LangChain"],
    status: "draft" as const,
    gradient: "from-indigo-500 to-blue-600",
    views: 670,
    updatedAt: "2026-05-05",
  },
  {
    id: 6,
    name: "EcoTracker",
    description: "碳足迹追踪",
    tags: ["React Native", "Firebase"],
    status: "published" as const,
    gradient: "from-emerald-500 to-green-600",
    views: 1082,
    updatedAt: "2026-04-28",
  },
];

export default function WorksPage() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [search, setSearch] = useState("");

  const filtered = works.filter((w) =>
    w.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">作品管理</h1>
          <p className="text-sm text-muted-foreground mt-1">管理您的所有作品项目</p>
        </div>
        <Button onClick={() => setDialogOpen(true)}>
          <Plus className="mr-2 h-4 w-4" /> 新建作品
        </Button>
      </div>

      {/* Toolbar */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="搜索作品..."
            className="pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex border border-border rounded-lg overflow-hidden">
          <button
            className={`p-2 ${viewMode === "grid" ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted"}`}
            onClick={() => setViewMode("grid")}
          >
            <LayoutGrid className="h-4 w-4" />
          </button>
          <button
            className={`p-2 ${viewMode === "list" ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted"}`}
            onClick={() => setViewMode("list")}
          >
            <List className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Grid view */}
      {viewMode === "grid" ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((work) => (
            <Card key={work.id} className="group border-border/50 hover:border-primary/50 transition-all">
              <div className={`h-32 bg-gradient-to-br ${work.gradient} flex items-center justify-center relative`}>
                <FolderOpen className="h-8 w-8 text-white/80" />
                <div className="absolute top-3 right-3">
                  <Badge variant={work.status === "published" ? "default" : "secondary"}>
                    {work.status === "published" ? "已发布" : "草稿"}
                  </Badge>
                </div>
              </div>
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-bold">{work.name}</h3>
                    <p className="text-sm text-muted-foreground">{work.description}</p>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger render={
                      <Button variant="ghost" size="icon" className="h-8 w-8" />
                    }>
                      <MoreHorizontal className="h-4 w-4" />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>
                        <Pencil className="mr-2 h-4 w-4" /> 编辑
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <ExternalLink className="mr-2 h-4 w-4" /> 预览
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive">
                        <Trash2 className="mr-2 h-4 w-4" /> 删除
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {work.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs">{tag}</Badge>
                  ))}
                </div>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Eye className="h-3 w-3" /> {work.views.toLocaleString()} 浏览
                  </span>
                  <span>{work.updatedAt}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        /* List view */
        <Card className="border-border/50">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>作品名称</TableHead>
                <TableHead>标签</TableHead>
                <TableHead>状态</TableHead>
                <TableHead>浏览量</TableHead>
                <TableHead>更新时间</TableHead>
                <TableHead className="text-right">操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((work) => (
                <TableRow key={work.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className={`h-8 w-8 rounded bg-gradient-to-br ${work.gradient} flex items-center justify-center`}>
                        <FolderOpen className="h-4 w-4 text-white" />
                      </div>
                      <div>
                        <p className="font-medium">{work.name}</p>
                        <p className="text-xs text-muted-foreground">{work.description}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {work.tags.slice(0, 2).map((tag) => (
                        <Badge key={tag} variant="outline" className="text-xs">{tag}</Badge>
                      ))}
                      {work.tags.length > 2 && (
                        <Badge variant="outline" className="text-xs">+{work.tags.length - 2}</Badge>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={work.status === "published" ? "default" : "secondary"}>
                      {work.status === "published" ? "已发布" : "草稿"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {work.views.toLocaleString()}
                  </TableCell>
                  <TableCell className="text-muted-foreground">{work.updatedAt}</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger render={
                        <Button variant="ghost" size="icon" className="h-8 w-8" />
                      }>
                        <MoreHorizontal className="h-4 w-4" />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <Pencil className="mr-2 h-4 w-4" /> 编辑
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <ExternalLink className="mr-2 h-4 w-4" /> 预览
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">
                          <Trash2 className="mr-2 h-4 w-4" /> 删除
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      )}

      {/* New work dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>新建作品</DialogTitle>
            <DialogDescription>添加一个新的作品项目到您的作品集</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 pt-4">
            <div className="space-y-2">
              <Label>作品名称</Label>
              <Input placeholder="输入作品名称" />
            </div>
            <div className="space-y-2">
              <Label>描述</Label>
              <Textarea placeholder="简要描述这个作品..." rows={3} />
            </div>
            <div className="space-y-2">
              <Label>技术标签（逗号分隔）</Label>
              <Input placeholder="React, TypeScript, Tailwind" />
            </div>
            <div className="space-y-2">
              <Label>封面渐变</Label>
              <div className="grid grid-cols-4 gap-2">
                {[
                  "from-blue-500 to-purple-600",
                  "from-emerald-500 to-teal-600",
                  "from-orange-500 to-red-600",
                  "from-pink-500 to-purple-600",
                  "from-indigo-500 to-blue-600",
                  "from-emerald-500 to-green-600",
                  "from-rose-500 to-red-600",
                  "from-cyan-500 to-blue-600",
                ].map((g) => (
                  <div
                    key={g}
                    className={`h-10 rounded-lg bg-gradient-to-br ${g} cursor-pointer border-2 border-transparent hover:border-foreground/50 transition-all`}
                  />
                ))}
              </div>
            </div>
            <div className="flex gap-3 pt-2">
              <Button className="flex-1" onClick={() => setDialogOpen(false)}>
                创建作品
              </Button>
              <Button variant="outline" onClick={() => setDialogOpen(false)}>
                取消
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
