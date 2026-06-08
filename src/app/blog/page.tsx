"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Search,
  ArrowLeft,
  BookOpen,
  Clock,
  Tag,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ThemeToggle } from "@/components/theme-toggle";

const allPosts = [
  {
    id: 1,
    title: "React 18 并发模式完全指南",
    excerpt: "深入理解 React 18 的并发特性，包括 Suspense、useTransition 和 useDeferredValue 的实际应用场景。从理论到实践，帮助你掌握现代 React 开发的核心概念。",
    date: "2026-05-20",
    readTime: "12 分钟",
    tags: ["React", "前端", "性能优化"],
    gradient: "from-blue-500 to-indigo-600",
    author: "李文",
  },
  {
    id: 2,
    title: "TypeScript 高级类型技巧",
    excerpt: "掌握条件类型、模板字面量类型和类型推断等高级 TypeScript 技巧。这些技巧能让你的代码更安全、更灵活、更易维护。",
    date: "2026-05-15",
    readTime: "8 分钟",
    tags: ["TypeScript", "编程", "前端"],
    gradient: "from-purple-500 to-pink-600",
    author: "李文",
  },
  {
    id: 3,
    title: "用 Tailwind CSS 打造设计系统",
    excerpt: "从零开始使用 Tailwind CSS 构建一套完整的设计系统，涵盖颜色、间距、排版等规范，以及如何确保团队协作的一致性。",
    date: "2026-05-10",
    readTime: "15 分钟",
    tags: ["CSS", "设计", "前端"],
    gradient: "from-teal-500 to-emerald-600",
    author: "李文",
  },
  {
    id: 4,
    title: "AI 如何改变前端开发",
    excerpt: "探讨 AI 工具如何重塑前端开发流程，从代码生成到设计稿转代码，AI 正在成为开发者的得力助手。",
    date: "2026-05-05",
    readTime: "10 分钟",
    tags: ["AI", "前端", "工具"],
    gradient: "from-orange-500 to-amber-600",
    author: "李文",
  },
  {
    id: 5,
    title: "从零搭建高性能 Next.js 应用",
    excerpt: "分享从项目初始化到生产部署的完整流程，包括路由设计、数据获取、性能优化和部署策略的最佳实践。",
    date: "2026-04-28",
    readTime: "20 分钟",
    tags: ["Next.js", "React", "性能优化"],
    gradient: "from-cyan-500 to-blue-600",
    author: "李文",
  },
  {
    id: 6,
    title: "Web 性能优化实战手册",
    excerpt: "总结 Web 性能优化的关键策略，涵盖图片优化、代码分割、缓存策略、CDN 配置等实战技巧。",
    date: "2026-04-20",
    readTime: "18 分钟",
    tags: ["性能优化", "前端", "DevOps"],
    gradient: "from-rose-500 to-red-600",
    author: "李文",
  },
];

const allTags = ["全部", "React", "TypeScript", "CSS", "AI", "Next.js", "性能优化", "前端", "设计", "工具"];

export default function BlogPage() {
  const [search, setSearch] = useState("");
  const [activeTag, setActiveTag] = useState("全部");

  const filtered = allPosts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(search.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(search.toLowerCase());
    const matchesTag =
      activeTag === "全部" || post.tags.includes(activeTag);
    return matchesSearch && matchesTag;
  });

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b border-border bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between mb-8">
            <Link
              href="/"
              className="flex items-center gap-2 font-bold text-lg"
            >
              <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                <Zap className="h-5 w-5 text-primary-foreground" />
              </div>
              CreativeFlow
            </Link>
            <ThemeToggle />
          </div>

          <div className="max-w-2xl">
            <Badge variant="secondary" className="mb-4">
              <BookOpen className="mr-1 h-3 w-3" /> 技术博客
            </Badge>
            <h1 className="text-3xl sm:text-4xl font-bold mb-3">技术博客</h1>
            <p className="text-muted-foreground">
              分享技术思考与实践经验，记录成长的每一步
            </p>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="搜索文章..."
              className="pl-9"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* Tag filter */}
        <div className="flex flex-wrap gap-2 mb-8">
          {allTags.map((tag) => (
            <Button
              key={tag}
              variant={activeTag === tag ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveTag(tag)}
              className="text-xs"
            >
              {tag}
            </Button>
          ))}
        </div>

        {/* Posts grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((post) => (
            <Link key={post.id} href={`/blog/${post.id}`}>
              <Card className="group overflow-hidden border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-1 h-full">
                <div
                  className={`h-40 bg-gradient-to-br ${post.gradient} flex items-center justify-center`}
                >
                  <BookOpen className="h-10 w-10 text-white/80 group-hover:scale-110 transition-transform" />
                </div>
                <CardContent className="p-5">
                  <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
                    <span>{post.date}</span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {post.readTime}
                    </span>
                  </div>
                  <h3 className="font-bold text-lg mb-2 group-hover:text-primary transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-3 mb-3">
                    {post.excerpt}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {post.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <Search className="h-12 w-12 mx-auto text-muted-foreground/50 mb-4" />
            <p className="text-muted-foreground">没有找到匹配的文章</p>
          </div>
        )}
      </main>
    </div>
  );
}
