"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  GitFork,
  Globe,
  Link2,
  Mail,
  ArrowRight,
  ExternalLink,
  Code2,
  Layers,
  Zap,
  Users,
  Calendar,
  MapPin,
  Clock,
  ChevronRight,
  BookOpen,
  Star,
  Send,
  ArrowUpRight,
  Menu,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

// --- Mock Data ---

const projects = [
  {
    id: 1,
    name: "FlowBoard",
    subtitle: "智能协作平台",
    description: "团队协作工具，包含看板管理、实时聊天和数据分析功能",
    tags: ["Next.js", "TypeScript", "Tailwind"],
    gradient: "from-blue-500 to-purple-600",
    icon: <Layers className="h-8 w-8 text-white" />,
  },
  {
    id: 2,
    name: "AI Knowledge Hub",
    subtitle: "知识管理",
    description: "类 Notion 编辑器，集成 AI 写作助手和智能搜索",
    tags: ["Tiptap", "OpenAI", "React"],
    gradient: "from-emerald-500 to-teal-600",
    icon: <Zap className="h-8 w-8 text-white" />,
  },
  {
    id: 3,
    name: "DataViz Pro",
    subtitle: "数据可视化",
    description: "交互式数据看板，支持实时图表和自定义仪表盘",
    tags: ["D3.js", "Recharts", "WebSocket"],
    gradient: "from-orange-500 to-red-600",
    icon: <Code2 className="h-8 w-8 text-white" />,
  },
  {
    id: 4,
    name: "PixelPerfect",
    subtitle: "设计系统",
    description: "包含 50+ 无障碍组件的设计系统和组件库",
    tags: ["React", "Storybook", "CSS-in-JS"],
    gradient: "from-pink-500 to-purple-600",
    icon: <Star className="h-8 w-8 text-white" />,
  },
  {
    id: 5,
    name: "SmartChat",
    subtitle: "AI 聊天助手",
    description: "多模型 AI 聊天应用，支持上下文理解和文件处理",
    tags: ["Python", "FastAPI", "LangChain"],
    gradient: "from-indigo-500 to-blue-600",
    icon: <Users className="h-8 w-8 text-white" />,
  },
  {
    id: 6,
    name: "EcoTracker",
    subtitle: "碳足迹追踪",
    description: "个人碳足迹追踪应用，帮助用户了解并减少碳排放",
    tags: ["React Native", "Firebase"],
    gradient: "from-emerald-500 to-green-600",
    icon: <Zap className="h-8 w-8 text-white" />,
  },
];

const blogPosts = [
  {
    id: 1,
    title: "React 18 并发模式完全指南",
    excerpt: "深入理解 React 18 的并发特性，包括 Suspense、useTransition 和 useDeferredValue 的实际应用场景。",
    date: "2026-05-20",
    readTime: "12 分钟",
    tags: ["React", "前端"],
    gradient: "from-blue-500 to-indigo-600",
  },
  {
    id: 2,
    title: "TypeScript 高级类型技巧",
    excerpt: "掌握条件类型、模板字面量类型和类型推断等高级 TypeScript 技巧，让你的代码更安全。",
    date: "2026-05-15",
    readTime: "8 分钟",
    tags: ["TypeScript", "编程"],
    gradient: "from-purple-500 to-pink-600",
  },
  {
    id: 3,
    title: "用 Tailwind CSS 打造设计系统",
    excerpt: "从零开始使用 Tailwind CSS 构建一套完整的设计系统，涵盖颜色、间距、排版等规范。",
    date: "2026-05-10",
    readTime: "15 分钟",
    tags: ["CSS", "设计"],
    gradient: "from-teal-500 to-emerald-600",
  },
];

const testimonials = [
  {
    name: "张明",
    company: "TechFlow 科技",
    role: "CTO",
    quote: "与他合作非常愉快，交付质量超出预期。他的技术能力和沟通效率都是一流的，强烈推荐！",
  },
  {
    name: "李薇",
    company: "创新设计工作室",
    role: "设计总监",
    quote: "他不仅懂技术，还很有设计审美。最终的产品既美观又好用，完美实现了我们的设计稿。",
  },
  {
    name: "王浩",
    company: "数据智能公司",
    role: "产品经理",
    quote: "响应速度快，理解需求准确，代码质量高。是我们合作过的最靠谱的开发者之一。",
  },
];

const skills = {
  "前端": ["React", "Next.js", "Vue", "TypeScript", "Tailwind CSS"],
  "后端": ["Node.js", "Python", "Go", "PostgreSQL", "Redis"],
  "工具": ["Git", "Docker", "AWS", "Figma", "VS Code"],
};

const experience = [
  {
    year: "2024 - 至今",
    role: "高级全栈工程师",
    company: "创新科技有限公司",
    description: "负责核心产品研发，主导了多个大型项目的架构设计和技术选型",
  },
  {
    year: "2022 - 2024",
    role: "前端技术负责人",
    company: "数字体验工作室",
    description: "带领 5 人前端团队，构建了企业级设计系统和多个高性能 Web 应用",
  },
  {
    year: "2021 - 2022",
    role: "全栈开发者",
    company: "开源社区 / 自由职业",
    description: "参与多个开源项目，为社区贡献代码。同时承接企业外包项目积累实战经验",
  },
];

const typingTexts = [
  "构建优雅的 Web 应用",
  "创造令人惊叹的用户体验",
  "用代码实现无限可能",
];

const stats = [
  { label: "项目", value: "50+" },
  { label: "文章", value: "200+" },
  { label: "开源贡献", value: "1000+" },
  { label: "工作经验", value: "5年" },
];

const navLinks = [
  { label: "作品", href: "#works" },
  { label: "博客", href: "/blog" },
  { label: "关于", href: "#about" },
  { label: "预约咨询", href: "#booking" },
];

// --- Components ---

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/80 backdrop-blur-xl border-b border-border shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
              <Zap className="h-5 w-5 text-primary-foreground" />
            </div>
            <span>CreativeFlow</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <ThemeToggle />
            <Button size="sm">联系我</Button>
          </div>

          <button
            className="md:hidden p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-background/95 backdrop-blur-xl border-b border-border">
          <div className="px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="block text-sm font-medium text-muted-foreground hover:text-foreground transition-colors py-2"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="flex items-center gap-2 pt-2">
              <ThemeToggle />
              <Button size="sm" className="flex-1">联系我</Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

function HeroSection() {
  const [typingIndex, setTypingIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentText = typingTexts[typingIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayText === currentText) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayText === "") {
      setIsDeleting(false);
      setTypingIndex((prev) => (prev + 1) % typingTexts.length);
    } else {
      timeout = setTimeout(
        () => {
          setDisplayText(
            isDeleting
              ? currentText.substring(0, displayText.length - 1)
              : currentText.substring(0, displayText.length + 1)
          );
        },
        isDeleting ? 50 : 100
      );
    }
    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, typingIndex]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-[10%] w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-[10%] w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-float-reverse" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-teal-500/5 rounded-full blur-3xl animate-pulse-glow" />

        {/* Geometric shapes */}
        <div className="absolute top-32 right-[20%] w-16 h-16 border-2 border-primary/20 rounded-lg rotate-45 animate-float-delayed" />
        <div className="absolute bottom-32 left-[15%] w-12 h-12 border-2 border-purple-500/20 rounded-full animate-float" />
        <div className="absolute top-[40%] right-[8%] w-8 h-8 bg-primary/10 rounded-sm rotate-12 animate-float-reverse" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Avatar */}
        <div className="mb-8 flex justify-center">
          <div className="relative">
            <div className="w-28 h-28 rounded-full bg-gradient-to-br from-primary via-teal-400 to-emerald-600 flex items-center justify-center text-4xl font-bold text-white shadow-lg shadow-primary/25 animate-pulse-glow">
              LW
            </div>
            <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-green-500 rounded-full border-4 border-background flex items-center justify-center">
              <div className="w-3 h-3 bg-white rounded-full" />
            </div>
          </div>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6">
          你好，我是
          <span className="bg-gradient-to-r from-primary via-teal-400 to-emerald-600 bg-clip-text text-transparent">
            {" "}
            李文
          </span>
        </h1>

        <p className="text-lg sm:text-xl text-muted-foreground mb-4">
          全栈开发者 · 创意工程师 · 开源贡献者
        </p>

        <div className="h-8 mb-8 flex items-center justify-center">
          <span className="text-primary font-medium">{displayText}</span>
          <span className="inline-block w-0.5 h-5 bg-primary ml-1 animate-pulse" />
        </div>

        {/* Social links */}
        <div className="flex items-center justify-center gap-4 mb-10">
          {[
            { icon: <GitFork className="h-5 w-5" />, label: "GitHub" },
            { icon: <Globe className="h-5 w-5" />, label: "Twitter" },
            { icon: <Link2 className="h-5 w-5" />, label: "LinkedIn" },
            { icon: <Mail className="h-5 w-5" />, label: "Email" },
          ].map((social) => (
            <a
              key={social.label}
              href="#"
              className="h-11 w-11 rounded-full border border-border bg-background/50 backdrop-blur flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 hover:bg-primary/5 transition-all"
              aria-label={social.label}
            >
              {social.icon}
            </a>
          ))}
        </div>

        <div className="flex items-center justify-center gap-4">
          <Button size="lg" render={<a href="#works" />}>
              查看作品 <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
          <Button size="lg" variant="outline" render={<a href="#booking" />}>
            预约咨询
          </Button>
        </div>
      </div>
    </section>
  );
}

function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

  return (
    <section id="works" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">精选作品</Badge>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            精选<span className="text-primary">作品</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            每个项目都代表着我对技术与设计的热爱，从概念到落地的完整旅程
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <Card
              key={project.id}
              className="group overflow-hidden cursor-pointer border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-1"
              onClick={() => setSelectedProject(project)}
            >
              <div className={`relative h-48 bg-gradient-to-br ${project.gradient} flex items-center justify-center`}>
                <div className="opacity-80 group-hover:scale-110 transition-transform duration-300">
                  {project.icon}
                </div>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <div className="flex gap-3">
                    <Button size="sm" variant="secondary">
                      查看详情
                    </Button>
                    <Button size="sm" variant="secondary">
                      <GitFork className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
              <CardContent className="p-5">
                <h3 className="font-bold text-lg mb-1">{project.name}</h3>
                <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Project Detail Dialog */}
        <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              {selectedProject && (
                <>
                  <div className={`h-40 rounded-lg bg-gradient-to-br ${selectedProject.gradient} flex items-center justify-center mb-4`}>
                    <div className="opacity-80 scale-150">
                      {selectedProject.icon}
                    </div>
                  </div>
                  <DialogTitle className="text-xl">
                    {selectedProject.name} - {selectedProject.subtitle}
                  </DialogTitle>
                  <DialogDescription>{selectedProject.description}</DialogDescription>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {selectedProject.tags.map((tag) => (
                      <Badge key={tag} variant="secondary">{tag}</Badge>
                    ))}
                  </div>
                  <div className="flex gap-3 pt-4">
                    <Button className="flex-1">
                      <ExternalLink className="mr-2 h-4 w-4" /> 在线预览
                    </Button>
                    <Button variant="outline" className="flex-1">
                      <GitFork className="mr-2 h-4 w-4" /> 源代码
                    </Button>
                  </div>
                </>
              )}
            </DialogHeader>
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">关于我</Badge>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            关于<span className="text-primary">我</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div className="flex flex-col items-center lg:items-start">
            <div className="w-full max-w-sm aspect-square rounded-2xl bg-gradient-to-br from-primary/20 via-teal-500/20 to-emerald-500/20 flex items-center justify-center mb-6 border border-border/50">
              <div className="text-6xl font-bold bg-gradient-to-r from-primary to-teal-500 bg-clip-text text-transparent">
                LW
              </div>
            </div>
            <h3 className="text-2xl font-bold mb-2">李文</h3>
            <p className="text-primary font-medium mb-4">全栈开发者 & 创意工程师</p>
          </div>

          <div>
            <p className="text-muted-foreground leading-relaxed mb-6 text-lg">
              热爱技术与设计的全栈开发者，专注于创造优雅且高性能的 Web 应用。
              拥有 5 年以上的开发经验，擅长将复杂的技术问题转化为简洁优雅的解决方案。
              开源社区的积极贡献者，相信技术可以改变世界，也相信好的设计能让技术更有温度。
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center p-4 rounded-xl bg-background border border-border/50">
                  <div className="text-2xl font-bold text-primary">{stat.value}</div>
                  <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Skills */}
            <div className="space-y-4">
              {Object.entries(skills).map(([category, items]) => (
                <div key={category}>
                  <h4 className="text-sm font-medium text-muted-foreground mb-2">{category}</h4>
                  <div className="flex flex-wrap gap-2">
                    {items.map((skill) => (
                      <Badge key={skill} variant="secondary" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Experience Timeline */}
        <div className="max-w-3xl mx-auto">
          <h3 className="text-xl font-bold mb-8 text-center">工作经历</h3>
          <div className="space-y-8">
            {experience.map((exp, i) => (
              <div key={i} className="relative pl-8 border-l-2 border-primary/20 last:border-transparent">
                <div className="absolute left-0 top-0 w-3 h-3 rounded-full bg-primary -translate-x-[7px] mt-1" />
                <Badge variant="outline" className="mb-2 text-xs">{exp.year}</Badge>
                <h4 className="font-bold text-lg">{exp.role}</h4>
                <p className="text-primary text-sm mb-2">{exp.company}</p>
                <p className="text-muted-foreground text-sm">{exp.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function BlogPreviewSection() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">最新文章</Badge>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            最新<span className="text-primary">文章</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            分享技术思考与实践经验，记录成长的每一步
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {blogPosts.map((post) => (
            <Link key={post.id} href={`/blog/${post.id}`}>
              <Card className="group overflow-hidden border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-1 h-full">
                <div className={`h-40 bg-gradient-to-br ${post.gradient} flex items-center justify-center`}>
                  <BookOpen className="h-10 w-10 text-white/80 group-hover:scale-110 transition-transform" />
                </div>
                <CardContent className="p-5">
                  <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
                    <span>{post.date}</span>
                    <span>·</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="font-bold text-lg mb-2 group-hover:text-primary transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                    {post.excerpt}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {post.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">{tag}</Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        <div className="text-center mt-10">
          <Button variant="outline" render={<Link href="/blog" />}>
              查看更多文章 <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">合作伙伴怎么说</Badge>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            合作伙伴<span className="text-primary">怎么说</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <Card key={i} className="border-border/50 hover:border-primary/50 transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex mb-1">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-muted-foreground mt-4 mb-6 leading-relaxed italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback className="bg-primary/10 text-primary text-sm font-bold">
                      {t.name[0]}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium text-sm">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.role} · {t.company}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function BookingSection() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="booking" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">预约咨询</Badge>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            预约<span className="text-primary">咨询</span>
          </h2>
          <p className="text-muted-foreground">让我们一起创造非凡</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact info */}
          <div className="space-y-4">
            <Card className="border-border/50">
              <CardContent className="p-5 flex items-start gap-4">
                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-medium text-sm">邮箱</h4>
                  <p className="text-sm text-muted-foreground">hello@creativeflow.dev</p>
                </div>
              </CardContent>
            </Card>
            <Card className="border-border/50">
              <CardContent className="p-5 flex items-start gap-4">
                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-medium text-sm">位置</h4>
                  <p className="text-sm text-muted-foreground">中国 · 远程协作</p>
                </div>
              </CardContent>
            </Card>
            <Card className="border-border/50">
              <CardContent className="p-5 flex items-start gap-4">
                <div className="h-10 w-10 rounded-lg bg-green-500/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="h-5 w-5 text-green-500" />
                </div>
                <div>
                  <h4 className="font-medium text-sm">状态</h4>
                  <p className="text-sm text-green-500 font-medium">可预约 · 通常 24 小时内回复</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Booking form */}
          <div className="lg:col-span-2">
            <Card className="border-border/50">
              <CardContent className="p-6">
                {submitted ? (
                  <div className="text-center py-12">
                    <div className="h-16 w-16 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-4">
                      <Send className="h-8 w-8 text-green-500" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">预约已提交！</h3>
                    <p className="text-muted-foreground">我会尽快与您联系，感谢您的信任。</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">姓名</Label>
                        <Input id="name" placeholder="您的姓名" required />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">邮箱</Label>
                        <Input id="email" type="email" placeholder="your@email.com" required />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="date">期望日期</Label>
                        <Input id="date" type="date" required />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="service">服务类型</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="选择服务类型" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="website">网站开发</SelectItem>
                            <SelectItem value="mobile">移动应用</SelectItem>
                            <SelectItem value="design">UI/UX 设计</SelectItem>
                            <SelectItem value="consulting">技术咨询</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="message">留言</Label>
                      <Textarea id="message" placeholder="请描述您的项目需求..." rows={4} />
                    </div>
                    <Button type="submit" className="w-full">
                      <Send className="mr-2 h-4 w-4" /> 发送预约
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2 font-bold text-lg">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
              <Zap className="h-5 w-5 text-primary-foreground" />
            </div>
            CreativeFlow
          </div>

          <p className="text-sm text-muted-foreground text-center">
            用创意连接世界，以技术驱动未来
          </p>

          <div className="flex items-center gap-3">
            {[GitFork, Globe, Link2, Mail].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="h-9 w-9 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-all"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <Separator className="my-6" />

        <p className="text-center text-xs text-muted-foreground">
          &copy; 2026 CreativeFlow. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

// --- Main Page ---

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <ProjectsSection />
      <AboutSection />
      <BlogPreviewSection />
      <TestimonialsSection />
      <BookingSection />
      <Footer />
    </div>
  );
}
