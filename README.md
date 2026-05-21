# SignBridge · 手语桥

> Every Sign, Heard. · 让每一种手语都被听见

SignBridge 是一个公益项目，聚焦"河南地方性手语表达 → 国家通用手语"的 AI 辅助识别与教学映射。

中国国际大学生创新大赛 2026 新西兰区域赛参赛项目。

---

## 项目结构

```
SignBridge-H5/
├── index.html              # 首页（4 入口导航）
├── upload.html             # 上传识别页 ⭐ 核心功能
├── library.html            # 20 词词库页
├── course.html             # 课程包页
├── community.html          # 公益共建页
├── css/
│   └── style.css           # 全局样式（移动端优先）
├── js/
│   ├── main.js             # 通用 JS（数据加载、Toast、返回导航）
│   └── recognize.js        # 假识别逻辑（demo MVP 阶段）
├── data/
│   └── demo_data.json      # 20 词完整数据
├── assets/
│   ├── videos/
│   │   ├── HN/             # 河南地方表达视频（待放入真实视频）
│   │   └── STD/            # 国家通用手语标准视频（待放入真实视频）
│   └── images/             # 图片素材
└── README.md               # 本文件
```

---

## 本地预览

### 方法一：Python（推荐，Mac 自带）

打开终端（Terminal），输入以下命令：

```bash
cd ~/Documents/SignBridge-H5
python3 -m http.server 8080
```

然后在浏览器打开：**http://localhost:8080**

### 方法二：npx（需要 Node.js）

```bash
cd ~/Documents/SignBridge-H5
npx http-server -p 8080 -c-1
```

然后在浏览器打开：**http://localhost:8080**

> `-c-1` 表示禁用缓存，方便开发时即时看到修改。

### 按 Ctrl+C 可以停止服务器。

---

## 部署到 GitHub Pages

### 第一步：注册 GitHub 账号

1. 打开 https://github.com
2. 点击右上角 **Sign up**
3. 按提示填写邮箱、密码、用户名
4. 验证邮箱

### 第二步：下载 Git（如果还没装）

Mac 用户打开终端，输入：

```bash
git --version
```

如果没有安装，会弹窗提示安装 Xcode Command Line Tools，按提示操作即可。

### 第三步：创建仓库并上传

在终端中依次执行：

```bash
# 1. 进入项目目录
cd ~/Documents/SignBridge-H5

# 2. 初始化 Git
git init

# 3. 添加所有文件
git add .

# 4. 提交
git commit -m "Initial commit: SignBridge H5 MVP"

# 5. 在 GitHub 网页上创建一个新仓库（记下仓库名，例如 signbridge-h5）
#    不要勾选 "Initialize this repository with a README"

# 6. 关联远程仓库（替换 YOUR_USERNAME 和 YOUR_REPO_NAME）
git remote add origin https://github.com/YOUR_USERNAME/signbridge-h5.git

# 7. 推送
git branch -M main
git push -u origin main
```

### 第四步：开启 GitHub Pages

1. 进入你的仓库页面
2. 点击 **Settings** → 左侧 **Pages**
3. **Branch** 选择 `main`，文件夹选 `/ (root)`
4. 点击 **Save**
5. 等待 1-2 分钟，页面会显示你的网址：`https://YOUR_USERNAME.github.io/signbridge-h5/`

---

## 如何替换视频文件

### 命名规则

- **河南地方表达**：`HN_<中文词>_<编号>.mp4` → 放入 `assets/videos/HN/`
  - 例如：`HN_医院_01.mp4`、`HN_谢谢_01.mp4`
- **国家通用标准**：`STD_<中文词>.mp4` → 放入 `assets/videos/STD/`
  - 例如：`STD_医院.mp4`、`STD_谢谢.mp4`

### 注意

- 视频格式仅支持 `.mp4` 和 `.mov`
- 单个视频建议控制在 **20MB 以内**（GitHub 对单个文件有 100MB 限制）
- 放好视频后刷新浏览器即可看到效果

---

## 如何更新 demo_data.json

1. 打开 `data/demo_data.json`
2. 每个词条的结构如下：

```json
{
  "id": "001",
  "category": "基础交流",
  "chinese": "你好",
  "english": "Hello",
  "scenario": "见面问候 / 日常打招呼",
  "hn_video": "assets/videos/HN/HN_你好_01.mp4",
  "std_video": "assets/videos/STD/STD_你好.mp4",
  "difference_note": "",
  "is_main_demo": false
}
```

3. 修改后刷新浏览器即可看到更新
4. `difference_note` 是河南地方表达和国家通用手语的差异说明，不填则为空字符串
5. `is_main_demo` 设为 `true` 的词会在词库页显示 ⭐ 标记

### 添加新词

复制上面结构，修改：
- `id`：递增编号（例如 "021"）
- `category`：选择现有 4 类或新建类别
- 视频路径指向你放入 `assets/videos/` 的对应文件

---

## 常见问题排查

### Q: 浏览器打开后样式错乱？
A: 确保是从 `http://localhost:8080` 访问，不要直接双击 HTML 文件打开（那样 CSS/JS 路径会失效）。

### Q: 视频不播放？
A: 检查视频文件是否存在于对应路径。当前 MVP 阶段视频文件是占位路径，放真实视频后即可播放。

### Q: 上传视频后识别失败？
A: 当前为 MVP 原型阶段，识别逻辑仅匹配含"医院/谢谢/帮助"的文件名。其他文件会显示"暂未收录"。

### Q: GitHub Pages 部署后 404？
A: 检查仓库 Settings → Pages，确保 Source 选择了 main 分支和 root 目录。需要等待 1-2 分钟生效。

### Q: 手机上样式不对？
A: 本页面针对 iPhone（375px × 812px）设计，其他尺寸会自动适配。如果出现异常，尝试清理浏览器缓存。

---

## 技术说明

- 纯静态页面，无后端依赖
- HTML + CSS + 原生 JavaScript
- 移动端优先设计
- 当前 MVP 阶段识别为模拟逻辑（1.5 秒延迟 + 随机置信度 88-92%）
- 郑州大学 - 惠灵顿维多利亚联合学院
