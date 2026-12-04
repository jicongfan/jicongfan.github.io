# Jicong Fan — Academic homepage

A lightweight academic website built for GitHub Pages with Jekyll. No custom plugin, Node.js build or paid hosting is required.

## 部署到原 GitHub Pages 仓库

**请先备份原仓库，建议先在独立分支预览，确认内容后再合并。**

1. 解压本 ZIP。将解压目录内的所有文件（包括 `_data`、`_layouts`、`assets` 等）放在 `jicongfan/jicongfan.github.io` 仓库根目录，不要再套一层文件夹。
2. 本次是清理后的完整源码，不是简单覆盖补丁：原仓库中的 `_pages`、`_posts`、`_articles`、`_expressions`、`_teaching`、`_talks`、`_drafts` 和其他模板示例文件应移除，以避免旧内容继续被索引或造成 URL 冲突。不要删除 Git 的历史记录（`.git`）。原 `CNAME` 内容为 `stuartgeiger.com`，属于模板作者，不应保留。
3. GitHub 仓库 Settings → Pages → Build and deployment：选择此前使用的发布方式。若使用默认方式，可选择 Deploy from a branch → main → / (root)。
4. 提交前确认没有错误的 Custom domain；提交后等待 GitHub Pages 构建成功，再检查首页、Publications、Research 和移动端。
5. 保留 `/about/`、`/about.html`、`/students/` 的重定向；`/cv/`、`/contact/` 等主要路径保持有效。

本地有 Ruby/Bundler 时可运行：

```bash
bundle install
bundle exec jekyll serve
```

然后访问 http://localhost:4000/ 。

## 日常维护

- **论文**：只需修改 `_data/publications.yml`。每篇论文的稳定 `id` 必须唯一，按年份从新到旧整理。所有论文可在 Publications 页面搜索和按年份筛选。
- **精选论文**：在对应论文中设置 `feature_order`（1–8）、`short_venue`、`summary`。首页会自动同步标题、作者和 Paper 链接。不需要再写一份首页论文列表。
- **预印本**：修改 `_data/preprints.yml`。
- **研究方向**：修改 `_data/research.yml`，引用论文的稳定 `id`。论文图保存在 `images/` 下。Research 页面的代表论文标题和链接自动从论文数据读取。
- **成员**：修改 `_data/people.yml`；已根据原有 Students 页面整理，未补写未确认的人员信息。
- **首页及动态**：修改 `index.html`。
- **招聘、课程及学术经历**：分别修改 `openings.html`、`teaching.html`、`cv.html`。
- **导航与链接**：`_data/navigation.yml` 和 `_config.yml`。
- **样式**：`assets/css/faculty.css`；论文筛选逻辑：`assets/js/publications.js`。

### 新增论文示例

```yaml
- id: paper-95
  year: 2027
  title: "Your paper title"
  authors: 'First Author, <strong>Jicong Fan</strong>*'
  venue: "ICML 2027"
  pdf: "https://example.com/paper.pdf"
```

请将示例替换为真实信息。没有真实链接时，省略 `pdf` 或 `code` 字段即可，页面不会生成空链接。若新增年份，将该记录放在数据文件顶部。

## 本次整理范围与待核对事项

- 合并原首页和 Publications 中的 94 条不重复的发表记录及 3 条预印本；收录 2026 年首页新增的 8 条记录。
- 保留了原主页中的真实个人照片、全部研究配图、两份 PAKDD PDF、课程大纲、招生条件、成员及学术服务信息。
- 清理原模板作者的示例博客、PDF、CV、Contact、域名、SEO 标识等。其中 `Subject Information Extraction for Novelty Detection with Domain Shifts` 原链接实际指向另一篇 PAKDD survey，暂不展示该链接。
- 原源码没有属于 Jicong Fan 的 CV PDF，所以 CV 链接改为基于已有履历的 Academic Profile 页面；待上传真实 CV 后可另行增加 PDF。
- 发布前请复核论文正式出版信息、外部 PDF/代码网址、招生要求、职称及成员近期变化。未对所有外部链接进行实时验证。
