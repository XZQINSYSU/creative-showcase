"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Clock,
  Calendar,
  Share2,
  BookOpen,
  Zap,
  Globe,
  Link2,
  Link as LinkIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Card, CardContent } from "@/components/ui/card";
import { ThemeToggle } from "@/components/theme-toggle";

const blogData: Record<string, {
  title: string;
  date: string;
  readTime: string;
  tags: string[];
  gradient: string;
  author: string;
  content: string;
  toc: string[];
}> = {
  "1": {
    title: "React 18 并发模式完全指南",
    date: "2026-05-20",
    readTime: "12 分钟",
    tags: ["React", "前端", "性能优化"],
    gradient: "from-blue-500 to-indigo-600",
    author: "李文",
    toc: ["什么是并发模式", "Suspense 的使用", "useTransition 详解", "useDeferredValue", "实际应用场景", "总结"],
    content: `
      <h2 id="什么是并发模式">什么是并发模式</h2>
      <p>React 18 引入的并发模式是 React 架构的一次重大升级。它允许 React 同时准备多个版本的 UI，使得应用能够根据用户的交互情况，灵活地中断、暂停和恢复渲染工作。</p>
      <p>与同步渲染不同，并发模式下的渲染是可以被打断的。这意味着 React 可以在渲染过程中切换到更高优先级的任务，从而确保用户界面始终保持响应性。</p>

      <h2 id="suspense-的使用">Suspense 的使用</h2>
      <p>Suspense 组件允许你在等待异步操作时显示一个后备 UI。在 React 18 中，Suspense 得到了显著增强，现在支持服务端渲染的流式传输。</p>
      <pre><code>function App() {
  return (
    &lt;Suspense fallback={&lt;Loading /&gt;}&gt;
      &lt;LazyComponent /&gt;
    &lt;/Suspense&gt;
  );
}</code></pre>
      <p>Suspense 不仅仅用于代码分割，它还可以与数据获取库（如 React Query、SWR）配合使用，实现声明式的数据加载体验。</p>

      <h2 id="useTransition-详解">useTransition 详解</h2>
      <p>useTransition 是 React 18 提供的一个新 Hook，它允许你将某些状态更新标记为"过渡"（transition），从而让 React 知道这些更新可以被低优先级处理。</p>
      <pre><code>function SearchPage() {
  const [query, setQuery] = useState('');
  const [isPending, startTransition] = useTransition();

  const handleSearch = (e) => {
    setQuery(e.target.value);
    startTransition(() => {
      // 高开销的搜索操作
      setSearchResults(filterResults(e.target.value));
    });
  };

  return (
    &lt;div&gt;
      &lt;input onChange={handleSearch} /&gt;
      {isPending && &lt;Spinner /&gt;}
      &lt;Results data={searchResults} /&gt;
    &lt;/div&gt;
  );
}</code></pre>

      <h2 id="useDeferredValue">useDeferredValue</h2>
      <p>useDeferredValue 允许你延迟更新 UI 的某些部分，使其在更"空闲"的时候再进行更新。它与 useTransition 类似，但更适合用于包裹现有值。</p>

      <h2 id="实际应用场景">实际应用场景</h2>
      <p>在实际项目中，并发模式特别适合以下场景：搜索框的实时过滤、列表的虚拟滚动、大型表单的实时验证、以及任何需要同时处理高优先级和低优先级更新的情况。</p>

      <h2 id="总结">总结</h2>
      <p>React 18 的并发模式为前端开发带来了新的可能性。通过合理使用 Suspense、useTransition 和 useDeferredValue，我们可以构建出更加流畅、响应更快的用户界面。掌握这些特性，将成为现代 React 开发者的必备技能。</p>
    `,
  },
  "2": {
    title: "TypeScript 高级类型技巧",
    date: "2026-05-15",
    readTime: "8 分钟",
    tags: ["TypeScript", "编程", "前端"],
    gradient: "from-purple-500 to-pink-600",
    author: "李文",
    toc: ["条件类型", "模板字面量类型", "类型推断", "递归类型", "实战技巧"],
    content: `
      <h2 id="条件类型">条件类型</h2>
      <p>条件类型是 TypeScript 中最强大的特性之一。它允许你根据条件关系来创建类型。语法类似于三元表达式：T extends U ? X : Y。</p>
      <pre><code>type IsString&lt;T&gt; = T extends string ? true : false;

type A = IsString&lt;"hello"&gt;; // true
type B = IsString&lt;42&gt;;      // false</code></pre>

      <h2 id="模板字面量类型">模板字面量类型</h2>
      <p>TypeScript 4.1 引入的模板字面量类型，允许你在类型层面进行字符串操作。这为 API 路由类型安全、CSS 属性类型化等场景提供了强大的支持。</p>
      <pre><code>type EventName = "click" | "focus" | "blur";
type HandlerName = \`on\${Capitalize&lt;EventName&gt;}\`;
// "onClick" | "onFocus" | "onBlur"</code></pre>

      <h2 id="类型推断">类型推断</h2>
      <p>infer 关键字让你在条件类型中提取类型信息。这在编写工具类型时非常有用。</p>
      <pre><code>type ReturnType&lt;T&gt; = T extends (...args: any[]) => infer R ? R : never;</code></pre>

      <h2 id="递归类型">递归类型</h2>
      <p>TypeScript 支持递归类型定义，可以处理嵌套数据结构的类型推断。</p>

      <h2 id="实战技巧">实战技巧</h2>
      <p>掌握这些高级类型技巧后，你可以在项目中实现更精确的类型约束，减少运行时错误，提升代码的可维护性和开发体验。</p>
    `,
  },
};

const defaultBlog = {
  title: "文章详情",
  date: "2026-05-01",
  readTime: "10 分钟",
  tags: ["技术"],
  gradient: "from-primary to-teal-600",
  author: "李文",
  toc: ["简介", "核心内容", "总结"],
  content: `
    <h2 id="简介">简介</h2>
    <p>这篇文章将深入探讨相关技术话题，帮助你更好地理解和应用。</p>
    <h2 id="核心内容">核心内容</h2>
    <p>以下是文章的核心观点和实践建议。</p>
    <h2 id="总结">总结</h2>
    <p>希望通过这篇文章，你能获得有价值的知识和灵感。</p>
  `,
};

export default function BlogDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const post = blogData[id] || { ...defaultBlog, title: `文章 #${id}` };

  const relatedPosts = [
    { id: 1, title: "React 18 并发模式完全指南" },
    { id: 2, title: "TypeScript 高级类型技巧" },
    { id: 3, title: "用 Tailwind CSS 打造设计系统" },
  ].filter((p) => String(p.id) !== id).slice(0, 2);

  return (
    <div className="min-h-screen">
      {/* Top nav */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
          <Link
            href="/blog"
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            返回博客
          </Link>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <Globe className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <Link2 className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <LinkIcon className="h-4 w-4" />
            </Button>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex gap-12">
          {/* Main content */}
          <article className="flex-1 min-w-0 max-w-3xl">
            {/* Cover */}
            <div className={`h-56 sm:h-72 rounded-2xl bg-gradient-to-br ${post.gradient} flex items-center justify-center mb-8`}>
              <BookOpen className="h-16 w-16 text-white/80" />
            </div>

            {/* Meta */}
            <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground mb-4">
              <span className="flex items-center gap-1">
                <Calendar className="h-4 w-4" /> {post.date}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4" /> {post.readTime}
              </span>
              <span>·</span>
              <span>{post.author}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-bold mb-4">{post.title}</h1>

            <div className="flex flex-wrap gap-2 mb-8">
              {post.tags.map((tag) => (
                <Badge key={tag} variant="secondary">{tag}</Badge>
              ))}
            </div>

            <Separator className="mb-8" />

            {/* Content */}
            <div
              className="prose prose-lg dark:prose-invert max-w-none
                prose-headings:font-bold prose-headings:tracking-tight
                prose-p:text-muted-foreground prose-p:leading-relaxed
                prose-pre:bg-muted prose-pre:border prose-pre:border-border
                prose-code:text-primary prose-code:font-mono prose-code:text-sm
                prose-code:before:content-none prose-code:after:content-none
                [&_pre]:rounded-lg [&_pre]:p-4 [&_pre]:overflow-x-auto"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />

            <Separator className="my-12" />

            {/* Related articles */}
            <div>
              <h3 className="text-xl font-bold mb-6">相关文章</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {relatedPosts.map((rp) => (
                  <Link key={rp.id} href={`/blog/${rp.id}`}>
                    <Card className="group border-border/50 hover:border-primary/50 transition-all">
                      <CardContent className="p-4">
                        <h4 className="font-medium group-hover:text-primary transition-colors">
                          {rp.title}
                        </h4>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          </article>

          {/* Sidebar TOC (desktop) */}
          <aside className="hidden xl:block w-64 flex-shrink-0">
            <div className="sticky top-20">
              <h4 className="font-bold text-sm mb-4 text-muted-foreground uppercase tracking-wider">
                目录
              </h4>
              <nav className="space-y-2">
                {post.toc.map((item) => (
                  <a
                    key={item}
                    href={`#${item}`}
                    className="block text-sm text-muted-foreground hover:text-primary transition-colors py-1 border-l-2 border-border hover:border-primary pl-3"
                  >
                    {item}
                  </a>
                ))}
              </nav>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
