"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  FileText,
  FolderOpen,
  Home,
  BookOpen,
  ArrowRight,
  Command,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
} from "@/components/ui/dialog";

interface SearchItem {
  id: string;
  title: string;
  description: string;
  type: "page" | "work" | "blog";
  href: string;
  icon: React.ReactNode;
}

const allItems: SearchItem[] = [
  {
    id: "home",
    title: "首页",
    description: "CreativeFlow 作品展示平台主页",
    type: "page",
    href: "/",
    icon: <Home className="h-4 w-4" />,
  },
  {
    id: "blog",
    title: "技术博客",
    description: "阅读最新的技术文章和分享",
    type: "page",
    href: "/blog",
    icon: <BookOpen className="h-4 w-4" />,
  },
  {
    id: "dashboard",
    title: "创作者面板",
    description: "管理作品、博客和预约",
    type: "page",
    href: "/dashboard",
    icon: <Command className="h-4 w-4" />,
  },
  {
    id: "work-1",
    title: "FlowBoard - 智能协作平台",
    description: "团队协作工具，包含看板管理、实时聊天和数据分析功能",
    type: "work",
    href: "/#works",
    icon: <FolderOpen className="h-4 w-4" />,
  },
  {
    id: "work-2",
    title: "AI Knowledge Hub - 知识管理",
    description: "类 Notion 编辑器，集成 AI 写作助手和智能搜索",
    type: "work",
    href: "/#works",
    icon: <FolderOpen className="h-4 w-4" />,
  },
  {
    id: "work-3",
    title: "DataViz Pro - 数据可视化",
    description: "交互式数据看板，支持实时图表和自定义仪表盘",
    type: "work",
    href: "/#works",
    icon: <FolderOpen className="h-4 w-4" />,
  },
  {
    id: "blog-1",
    title: "React 18 并发模式完全指南",
    description: "深入理解 React 18 的并发特性",
    type: "blog",
    href: "/blog/1",
    icon: <FileText className="h-4 w-4" />,
  },
  {
    id: "blog-2",
    title: "TypeScript 高级类型技巧",
    description: "掌握条件类型、模板字面量类型等高级技巧",
    type: "blog",
    href: "/blog/2",
    icon: <FileText className="h-4 w-4" />,
  },
  {
    id: "blog-3",
    title: "用 Tailwind CSS 打造设计系统",
    description: "从零开始使用 Tailwind CSS 构建设计系统",
    type: "blog",
    href: "/blog/3",
    icon: <FileText className="h-4 w-4" />,
  },
  {
    id: "blog-4",
    title: "AI 如何改变前端开发",
    description: "探讨 AI 工具如何重塑前端开发流程",
    type: "blog",
    href: "/blog/4",
    icon: <FileText className="h-4 w-4" />,
  },
  {
    id: "blog-5",
    title: "从零搭建高性能 Next.js 应用",
    description: "从项目初始化到生产部署的完整流程",
    type: "blog",
    href: "/blog/5",
    icon: <FileText className="h-4 w-4" />,
  },
  {
    id: "blog-6",
    title: "Web 性能优化实战手册",
    description: "Web 性能优化的关键策略和实战技巧",
    type: "blog",
    href: "/blog/6",
    icon: <FileText className="h-4 w-4" />,
  },
];

const typeLabels: Record<string, string> = {
  page: "页面",
  work: "作品",
  blog: "文章",
};

export function GlobalSearch() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const router = useRouter();

  const filtered = allItems.filter(
    (item) =>
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.description.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) => Math.min(prev + 1, filtered.length - 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) => Math.max(prev - 1, 0));
      } else if (e.key === "Enter" && filtered[selectedIndex]) {
        router.push(filtered[selectedIndex].href);
        setOpen(false);
        setQuery("");
      }
    },
    [filtered, selectedIndex, router]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-border bg-background/50 text-sm text-muted-foreground hover:bg-muted transition-colors"
      >
        <Search className="h-4 w-4" />
        <span className="hidden sm:inline">搜索...</span>
        <kbd className="hidden sm:inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-muted text-[10px] font-mono">
          <Command className="h-2.5 w-2.5" />K
        </kbd>
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-lg p-0 gap-0">
          <div className="flex items-center border-b border-border px-4">
            <Search className="h-4 w-4 text-muted-foreground" />
            <input
              placeholder="搜索作品、文章、页面..."
              className="flex-1 h-12 bg-transparent text-sm outline-none px-3"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              autoFocus
            />
          </div>

          <div className="max-h-80 overflow-y-auto p-2">
            {filtered.length === 0 ? (
              <div className="py-8 text-center text-sm text-muted-foreground">
                没有找到匹配的结果
              </div>
            ) : (
              <div className="space-y-0.5">
                {filtered.map((item, index) => (
                  <button
                    key={item.id}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-colors ${
                      index === selectedIndex
                        ? "bg-primary/10 text-primary"
                        : "hover:bg-muted"
                    }`}
                    onClick={() => {
                      router.push(item.href);
                      setOpen(false);
                      setQuery("");
                    }}
                    onMouseEnter={() => setSelectedIndex(index)}
                  >
                    <div className="h-8 w-8 rounded-md bg-muted flex items-center justify-center flex-shrink-0">
                      {item.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{item.title}</p>
                      <p className="text-xs text-muted-foreground truncate">
                        {item.description}
                      </p>
                    </div>
                    <Badge variant="outline" className="text-[10px] flex-shrink-0">
                      {typeLabels[item.type]}
                    </Badge>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="border-t border-border px-4 py-2 flex items-center gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <kbd className="px-1 py-0.5 rounded bg-muted text-[10px]">↑</kbd>
              <kbd className="px-1 py-0.5 rounded bg-muted text-[10px]">↓</kbd>
              导航
            </span>
            <span className="flex items-center gap-1">
              <kbd className="px-1 py-0.5 rounded bg-muted text-[10px]">Enter</kbd>
              打开
            </span>
            <span className="flex items-center gap-1">
              <kbd className="px-1 py-0.5 rounded bg-muted text-[10px]">Esc</kbd>
              关闭
            </span>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
