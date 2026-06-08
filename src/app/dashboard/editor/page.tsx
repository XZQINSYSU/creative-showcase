"use client";

import { useState, useCallback } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";
import Highlight from "@tiptap/extension-highlight";
import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";
import TaskList from "@tiptap/extension-task-list";
import TaskItem from "@tiptap/extension-task-item";
import Typography from "@tiptap/extension-typography";
import {
  Bold,
  Italic,
  Strikethrough,
  Code,
  Heading1,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  ListChecks,
  Quote,
  Minus,
  ImagePlus,
  Link as LinkIcon,
  Highlighter,
  Undo,
  Redo,
  Eye,
  EyeOff,
  Save,
  Send,
  Tag,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";

const gradientPresets = [
  { name: "蓝紫", class: "from-blue-500 to-purple-600" },
  { name: "翠绿", class: "from-emerald-500 to-teal-600" },
  { name: "橙红", class: "from-orange-500 to-red-600" },
  { name: "粉紫", class: "from-pink-500 to-purple-600" },
  { name: "靛蓝", class: "from-indigo-500 to-blue-600" },
  { name: "翠绿", class: "from-emerald-500 to-green-600" },
];

function MenuBar({ editor }: { editor: ReturnType<typeof useEditor> }) {
  if (!editor) return null;

  const buttonClass = (active: boolean) =>
    `h-8 w-8 p-0 ${active ? "bg-primary/10 text-primary" : "text-muted-foreground hover:text-foreground"}`;

  return (
    <div className="flex items-center gap-1 flex-wrap p-2 border-b border-border">
      <Button
        variant="ghost"
        size="icon"
        className={buttonClass(editor.isActive("heading", { level: 1 }))}
        onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
      >
        <Heading1 className="h-4 w-4" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        className={buttonClass(editor.isActive("heading", { level: 2 }))}
        onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
      >
        <Heading2 className="h-4 w-4" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        className={buttonClass(editor.isActive("heading", { level: 3 }))}
        onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
      >
        <Heading3 className="h-4 w-4" />
      </Button>

      <Separator orientation="vertical" className="h-6 mx-1" />

      <Button
        variant="ghost"
        size="icon"
        className={buttonClass(editor.isActive("bold"))}
        onClick={() => editor.chain().focus().toggleBold().run()}
      >
        <Bold className="h-4 w-4" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        className={buttonClass(editor.isActive("italic"))}
        onClick={() => editor.chain().focus().toggleItalic().run()}
      >
        <Italic className="h-4 w-4" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        className={buttonClass(editor.isActive("strike"))}
        onClick={() => editor.chain().focus().toggleStrike().run()}
      >
        <Strikethrough className="h-4 w-4" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        className={buttonClass(editor.isActive("code"))}
        onClick={() => editor.chain().focus().toggleCode().run()}
      >
        <Code className="h-4 w-4" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        className={buttonClass(editor.isActive("highlight"))}
        onClick={() => editor.chain().focus().toggleHighlight().run()}
      >
        <Highlighter className="h-4 w-4" />
      </Button>

      <Separator orientation="vertical" className="h-6 mx-1" />

      <Button
        variant="ghost"
        size="icon"
        className={buttonClass(editor.isActive("bulletList"))}
        onClick={() => editor.chain().focus().toggleBulletList().run()}
      >
        <List className="h-4 w-4" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        className={buttonClass(editor.isActive("orderedList"))}
        onClick={() => editor.chain().focus().toggleOrderedList().run()}
      >
        <ListOrdered className="h-4 w-4" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        className={buttonClass(editor.isActive("taskList"))}
        onClick={() => editor.chain().focus().toggleTaskList().run()}
      >
        <ListChecks className="h-4 w-4" />
      </Button>

      <Separator orientation="vertical" className="h-6 mx-1" />

      <Button
        variant="ghost"
        size="icon"
        className={buttonClass(editor.isActive("blockquote"))}
        onClick={() => editor.chain().focus().toggleBlockquote().run()}
      >
        <Quote className="h-4 w-4" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        className={buttonClass(false)}
        onClick={() => editor.chain().focus().setHorizontalRule().run()}
      >
        <Minus className="h-4 w-4" />
      </Button>

      <Separator orientation="vertical" className="h-6 mx-1" />

      <Button
        variant="ghost"
        size="icon"
        className={buttonClass(false)}
        onClick={() => editor.chain().focus().undo().run()}
        disabled={!editor.can().undo()}
      >
        <Undo className="h-4 w-4" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        className={buttonClass(false)}
        onClick={() => editor.chain().focus().redo().run()}
        disabled={!editor.can().redo()}
      >
        <Redo className="h-4 w-4" />
      </Button>
    </div>
  );
}

export default function EditorPage() {
  const [title, setTitle] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState("");
  const [selectedGradient, setSelectedGradient] = useState(gradientPresets[0].class);
  const [isPublished, setIsPublished] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  const editor = useEditor({
    extensions: [
      StarterKit,
      Placeholder.configure({ placeholder: "开始写作... 输入 / 打开快捷命令" }),
      Highlight,
      Image,
      Link,
      TaskList,
      TaskItem.configure({ nested: true }),
      Typography,
    ],
    content: "",
  });

  const wordCount = editor?.storage.characterCount?.words?.() || editor?.getText().split(/\s+/).filter(Boolean).length || 0;
  const charCount = editor?.getText().length || 0;
  const readTime = Math.max(1, Math.ceil(charCount / 500));

  const addTag = () => {
    const trimmed = tagInput.trim();
    if (trimmed && !tags.includes(trimmed)) {
      setTags([...tags, trimmed]);
      setTagInput("");
    }
  };

  const removeTag = (tag: string) => {
    setTags(tags.filter((t) => t !== tag));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">博客编辑</h1>
          <p className="text-sm text-muted-foreground mt-1">使用富文本编辑器撰写文章</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <Switch
              id="publish-mode"
              checked={isPublished}
              onCheckedChange={setIsPublished}
            />
            <Label htmlFor="publish-mode" className="text-sm">
              {isPublished ? "已发布" : "草稿"}
            </Label>
          </div>
          <Button variant="outline" size="sm" onClick={() => setShowPreview(!showPreview)}>
            {showPreview ? <EyeOff className="mr-1.5 h-3.5 w-3.5" /> : <Eye className="mr-1.5 h-3.5 w-3.5" />}
            预览
          </Button>
          <Button variant="outline" size="sm">
            <Save className="mr-1.5 h-3.5 w-3.5" /> 保存
          </Button>
          <Button size="sm">
            <Send className="mr-1.5 h-3.5 w-3.5" /> 发布
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Editor */}
        <div className="lg:col-span-3">
          <Card className="border-border/50">
            <CardContent className="p-0">
              {/* Title */}
              <div className="p-4 pb-0">
                <Input
                  placeholder="文章标题..."
                  className="text-2xl font-bold border-none focus-visible:ring-0 px-0 h-auto placeholder:text-muted-foreground/50"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>

              {/* Toolbar */}
              <MenuBar editor={editor} />

              {/* Editor content */}
              <div className="min-h-[500px] p-4">
                <EditorContent
                  editor={editor}
                  className="prose prose-lg dark:prose-invert max-w-none min-h-[400px]
                    prose-headings:font-bold
                    prose-p:text-muted-foreground
                    [&_.ProseMirror]:outline-none [&_.ProseMirror]:min-h-[400px]
                    [&_.ProseMirror_p.is-editor-empty:first-child::before]:text-muted-foreground/50
                    [&_.ProseMirror_p.is-editor-empty:first-child::before]:content-[attr(data-placeholder)]
                    [&_.ProseMirror_p.is-editor-empty:first-child::before]:float-left
                    [&_.ProseMirror_p.is-editor-empty:first-child::before]:h-0
                    [&_.ProseMirror_blockquote]:border-l-primary
                    [&_.ProseMirror_pre]:bg-muted [&_.ProseMirror_pre]:rounded-lg [&_.ProseMirror_pre]:p-4"
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Cover image */}
          <Card className="border-border/50">
            <CardContent className="p-4">
              <h3 className="font-medium text-sm mb-3">封面图片</h3>
              <div className="grid grid-cols-3 gap-2">
                {gradientPresets.map((g) => (
                  <div
                    key={g.class}
                    className={`h-14 rounded-lg bg-gradient-to-br ${g} cursor-pointer border-2 transition-all ${
                      selectedGradient === g.class ? "border-foreground" : "border-transparent hover:border-foreground/30"
                    }`}
                    onClick={() => setSelectedGradient(g.class)}
                  />
                ))}
              </div>
              <div className={`mt-3 h-32 rounded-lg bg-gradient-to-br ${selectedGradient}`} />
            </CardContent>
          </Card>

          {/* Tags */}
          <Card className="border-border/50">
            <CardContent className="p-4">
              <h3 className="font-medium text-sm mb-3">标签</h3>
              <div className="flex gap-2 mb-3">
                <Input
                  placeholder="添加标签"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addTag();
                    }
                  }}
                  className="text-sm"
                />
                <Button variant="outline" size="sm" onClick={addTag}>
                  <Tag className="h-3.5 w-3.5" />
                </Button>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="text-xs gap-1">
                    {tag}
                    <button onClick={() => removeTag(tag)}>
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Stats */}
          <Card className="border-border/50">
            <CardContent className="p-4 space-y-3">
              <h3 className="font-medium text-sm">统计信息</h3>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">字数</span>
                <span className="font-medium">{charCount}</span>
              </div>
              <Separator />
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">预计阅读时间</span>
                <span className="font-medium">{readTime} 分钟</span>
              </div>
              <Separator />
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">状态</span>
                <Badge variant={isPublished ? "default" : "secondary"}>
                  {isPublished ? "已发布" : "草稿"}
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
