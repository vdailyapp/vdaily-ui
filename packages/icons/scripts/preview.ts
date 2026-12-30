import fs from 'node:fs';
import path from 'node:path';

const rootDir = path.resolve(import.meta.dir, '..');
const svgDir = path.join(rootDir, 'svg');
const metaPath = path.join(rootDir, 'meta.json');
const previewDir = path.join(rootDir, 'preview');

function generatePreview() {
  const meta = JSON.parse(fs.readFileSync(metaPath, 'utf-8'));
  const svgFiles = fs.readdirSync(svgDir).filter((f) => f.endsWith('.svg'));

  const iconSymbols: string[] = [];
  const iconsData: Array<{
    name: string;
    label: string;
    category: string;
    keywords: string[];
  }> = [];

  for (const file of svgFiles) {
    const name = path.basename(file, '.svg');
    const content = fs.readFileSync(path.join(svgDir, file), 'utf-8');
    const inner = content
      .replace(/<svg[^>]*>/, '')
      .replace(/<\/svg>/, '')
      .trim();

    iconSymbols.push(
      `<symbol id="icon-${name}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${inner}</symbol>`
    );

    const m = meta[name] || {
      category: 'other',
      label: name,
      keywords: [],
    };
    iconsData.push({
      name,
      label: m.label || name,
      category: m.category || 'other',
      keywords: m.keywords || [],
    });
  }

  // Group by category
  const categories: Record<string, typeof iconsData> = {};
  for (const item of iconsData) {
    if (!categories[item.category]) categories[item.category] = [];
    categories[item.category].push(item);
  }

  const html = `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>@vdailyapp/icons — Team Agent Workspace Preview</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&display=swap" rel="stylesheet">
  <style>
    :root {
      --bg-canvas: #FAF8F5;
      --bg-surface: #FFFFFF;
      --bg-subtle: #F2EFE9;
      --border-subtle: #E6E1D8;
      --border-strong: #D4CDBC;
      --text-main: #2B2A28;
      --text-muted: #6E6A63;
      --text-soft: #9E988D;
      --brand-teal: #0D766E;
      --brand-teal-light: #CCFBF1;
      --amber-alert: #D97706;
      --amber-light: #FEF3C7;
      --font-humanist: 'Be Vietnam Pro', system-ui, -apple-system, sans-serif;
    }

    [data-theme="dark"] {
      --bg-canvas: #161514;
      --bg-surface: #1E1D1B;
      --bg-subtle: #272523;
      --border-subtle: #383531;
      --border-strong: #4E4A44;
      --text-main: #E8E4DE;
      --text-muted: #A8A298;
      --text-soft: #706B62;
      --brand-teal: #14B8A6;
      --brand-teal-light: #134E48;
      --amber-alert: #F59E0B;
      --amber-light: #78350F;
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      background-color: var(--bg-canvas);
      color: var(--text-main);
      font-family: var(--font-humanist);
      font-size: 14px;
      line-height: 1.5;
      padding: 32px;
      transition: background-color 0.2s, color 0.2s;
    }

    header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 24px;
      padding-bottom: 16px;
      border-bottom: 1px solid var(--border-subtle);
    }

    .title-area h1 {
      font-size: 20px;
      font-weight: 700;
      letter-spacing: -0.01em;
      color: var(--text-main);
    }

    .title-area p {
      font-size: 13px;
      color: var(--text-muted);
      margin-top: 2px;
    }

    .controls {
      display: flex;
      gap: 12px;
      align-items: center;
    }

    .search-input {
      background: var(--bg-surface);
      border: 1px solid var(--border-subtle);
      border-radius: 6px;
      padding: 8px 12px;
      font-family: inherit;
      font-size: 13px;
      color: var(--text-main);
      width: 260px;
      outline: none;
    }
    .search-input:focus {
      border-color: var(--brand-teal);
    }

    button.btn {
      background: var(--bg-surface);
      border: 1px solid var(--border-subtle);
      border-radius: 6px;
      padding: 8px 14px;
      font-family: inherit;
      font-size: 13px;
      font-weight: 500;
      color: var(--text-main);
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }
    button.btn:hover {
      background: var(--bg-subtle);
      border-color: var(--border-strong);
    }

    .workspace-test-strip {
      display: grid;
      grid-template-columns: 260px 1fr;
      gap: 20px;
      margin-bottom: 36px;
      background: var(--bg-surface);
      border: 1px solid var(--border-subtle);
      border-radius: 8px;
      overflow: hidden;
      box-shadow: 0 1px 3px rgba(0,0,0,0.03);
    }

    /* Mock Sidebar */
    .mock-sidebar {
      background: var(--bg-subtle);
      padding: 16px;
      border-right: 1px solid var(--border-subtle);
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .sidebar-section-title {
      font-size: 11px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--text-soft);
      margin-bottom: 8px;
    }
    .nav-item {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 6px 10px;
      border-radius: 6px;
      font-size: 13.5px;
      font-weight: 500;
      color: var(--text-main);
      cursor: pointer;
    }
    .nav-item.active {
      background: var(--bg-surface);
      color: var(--brand-teal);
      border: 1px solid var(--border-subtle);
    }
    .member-item {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 5px 8px;
      font-size: 13px;
    }
    .avatar-human {
      width: 24px;
      height: 24px;
      border-radius: 50%;
      background: var(--bg-surface);
      border: 1.5px solid var(--border-strong);
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .avatar-agent {
      width: 24px;
      height: 24px;
      border-radius: 4px;
      background: var(--bg-surface);
      border: 1.5px solid var(--brand-teal);
      display: flex;
      align-items: center;
      justify-content: center;
    }

    /* Mock Main Content Area */
    .mock-content {
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .mock-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1px solid var(--border-subtle);
      padding-bottom: 12px;
    }
    .status-chips {
      display: flex;
      gap: 8px;
    }
    .chip {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 4px 10px;
      border-radius: 999px;
      font-size: 12px;
      font-weight: 500;
      border: 1px solid var(--border-subtle);
      background: var(--bg-surface);
    }
    .chip.chip-draft {
      border-color: var(--text-soft);
      border-style: dashed;
      color: var(--text-muted);
    }
    .chip.chip-approved {
      border-color: var(--brand-teal);
      color: var(--brand-teal);
      background: var(--brand-teal-light);
    }
    .chip.chip-conflict {
      border-color: var(--amber-alert);
      color: var(--amber-alert);
      background: var(--amber-light);
    }

    .state-cards-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
      gap: 12px;
    }
    .state-card {
      padding: 12px;
      border-radius: 6px;
      border: 1px solid var(--border-subtle);
      background: var(--bg-surface);
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .state-card-header {
      display: flex;
      align-items: center;
      gap: 8px;
      font-weight: 600;
      font-size: 13px;
    }

    /* Icons Grid */
    .category-section {
      margin-top: 32px;
    }
    .category-title {
      font-size: 15px;
      font-weight: 600;
      color: var(--text-main);
      margin-bottom: 14px;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .category-title span {
      font-size: 12px;
      font-weight: 400;
      color: var(--text-soft);
    }

    .icons-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
      gap: 12px;
    }

    .icon-card {
      background: var(--bg-surface);
      border: 1px solid var(--border-subtle);
      border-radius: 8px;
      padding: 12px;
      display: flex;
      flex-direction: column;
      gap: 8px;
      position: relative;
    }
    .icon-card:hover {
      border-color: var(--border-strong);
    }

    .icon-sizes {
      display: flex;
      align-items: center;
      gap: 16px;
      padding: 12px 8px;
      background: var(--bg-subtle);
      border-radius: 6px;
      justify-content: space-around;
      position: relative;
    }

    .icon-wrapper {
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: var(--text-main);
    }

    .grid-overlay {
      position: absolute;
      top: 0; left: 0; width: 100%; height: 100%;
      border: 1px solid rgba(13, 118, 110, 0.3);
      pointer-events: none;
      display: none;
    }
    .grid-overlay::after {
      content: '';
      position: absolute;
      top: 2px; left: 2px; right: 2px; bottom: 2px;
      border: 1px dashed rgba(217, 119, 6, 0.4);
    }
    body.show-grid .grid-overlay {
      display: block;
    }

    .icon-meta {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    .icon-name {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 12px;
      font-weight: 600;
      color: var(--text-main);
    }
    .icon-label {
      font-size: 11.5px;
      color: var(--text-muted);
    }
    .icon-keywords {
      font-size: 11px;
      color: var(--text-soft);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    svg.icon {
      stroke: currentColor;
      fill: none;
    }
  </style>
</head>
<body>
  <svg style="display: none;">
    ${iconSymbols.join('\n')}
  </svg>

  <header>
    <div class="title-area">
      <h1>@vdailyapp/icons — Team Agent Workspace</h1>
      <p>Thư viện biểu tượng SVG độc bản: Điềm đạm, tin cậy, phân định rõ Người & AI Agent.</p>
    </div>
    <div class="controls">
      <input type="text" id="searchInput" class="search-input" placeholder="Tìm kiếm icon (tên, nhãn, từ khoá)..." />
      <button id="toggleGridBtn" class="btn">Bật lưới 24×24</button>
      <button id="themeToggleBtn" class="btn">Chuyển Giao diện Sáng/Tối</button>
    </div>
  </header>

  <!-- Context Verification Strip -->
  <section class="workspace-test-strip">
    <div class="mock-sidebar">
      <div>
        <div class="sidebar-section-title">Điều hướng</div>
        <div class="nav-item active">
          <svg class="icon" width="20" height="20"><use href="#icon-home"/></svg>
          <span>Tổng quan</span>
        </div>
        <div class="nav-item">
          <svg class="icon" width="20" height="20"><use href="#icon-review-queue"/></svg>
          <span>Chờ duyệt</span>
        </div>
        <div class="nav-item">
          <svg class="icon" width="20" height="20"><use href="#icon-tasks"/></svg>
          <span>Công việc</span>
        </div>
        <div class="nav-item">
          <svg class="icon" width="20" height="20"><use href="#icon-document"/></svg>
          <span>Tài liệu</span>
        </div>
      </div>

      <div>
        <div class="sidebar-section-title">Thành viên Workspace</div>
        <div class="member-item">
          <div class="avatar-human">
            <svg class="icon" width="16" height="16"><use href="#icon-person"/></svg>
          </div>
          <span>Nguyễn Nam (Lead)</span>
        </div>
        <div class="member-item">
          <div class="avatar-agent">
            <svg class="icon" width="16" height="16"><use href="#icon-agent-archivist"/></svg>
          </div>
          <span>Archivist (Agent)</span>
        </div>
        <div class="member-item">
          <div class="avatar-agent">
            <svg class="icon" width="16" height="16"><use href="#icon-agent-scribe"/></svg>
          </div>
          <span>Scribe (Agent)</span>
        </div>
        <div class="member-item">
          <div class="avatar-agent">
            <svg class="icon" width="16" height="16"><use href="#icon-agent-analyst"/></svg>
          </div>
          <span>Analyst (Agent)</span>
        </div>
      </div>
    </div>

    <div class="mock-content">
      <div class="mock-header">
        <div>
          <h2 style="font-size: 15px; font-weight: 600;">Biên bản cuộc họp giao ban sáng</h2>
          <span style="font-size: 12px; color: var(--text-soft);">Tạo bởi Scribe Agent lúc 09:30 AM</span>
        </div>
        <div class="status-chips">
          <div class="chip chip-draft">
            <svg class="icon" width="14" height="14"><use href="#icon-state-draft"/></svg>
            <span>Dự thảo (Draft)</span>
          </div>
          <div class="chip chip-approved">
            <svg class="icon" width="14" height="14"><use href="#icon-state-approved"/></svg>
            <span>Đã chốt (Approved)</span>
          </div>
          <div class="chip chip-conflict">
            <svg class="icon" width="14" height="14"><use href="#icon-state-conflict"/></svg>
            <span>Mâu thuẫn (Conflict)</span>
          </div>
        </div>
      </div>

      <div class="state-cards-grid">
        <div class="state-card">
          <div class="state-card-header">
            <svg class="icon" width="18" height="18"><use href="#icon-state-draft"/></svg>
            <span>Dự thảo đề xuất</span>
          </div>
          <p style="font-size: 12px; color: var(--text-muted);">Viền đứt nét. Thông tin do agent tổng hợp, đang chờ người phê duyệt.</p>
        </div>

        <div class="state-card">
          <div class="state-card-header" style="color: var(--brand-teal);">
            <svg class="icon" width="18" height="18"><use href="#icon-state-approved"/></svg>
            <span>Đã phê duyệt</span>
          </div>
          <p style="font-size: 12px; color: var(--text-muted);">Viền liền nét + dấu tích. Chính thức trở thành tri thức của tổ chức.</p>
        </div>

        <div class="state-card">
          <div class="state-card-header" style="color: var(--amber-alert);">
            <svg class="icon" width="18" height="18"><use href="#icon-state-conflict"/></svg>
            <span>Cảnh báo mâu thuẫn</span>
          </div>
          <p style="font-size: 12px; color: var(--text-muted);">Hai mũi tên đối lập va chạm. Có mâu thuẫn giữa 2 quyết định.</p>
        </div>

        <div class="state-card">
          <div class="state-card-header">
            <svg class="icon" width="18" height="18"><use href="#icon-state-stale"/></svg>
            <span>Tài liệu đã cũ</span>
          </div>
          <p style="font-size: 12px; color: var(--text-muted);">Hình liền khuyết góc kèm kim đồng hồ. Nguồn dữ liệu đã thay đổi.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- Icons Catalog -->
  <main id="iconsCatalog">
    ${Object.entries(categories)
      .map(
        ([category, items]) => `
      <section class="category-section" data-category="${category}">
        <h2 class="category-title">
          ${category.toUpperCase()} <span>(${items.length} icons)</span>
        </h2>
        <div class="icons-grid">
          ${items
            .map(
              (item) => `
            <div class="icon-card" data-name="${item.name}" data-keywords="${item.keywords.join(' ').toLowerCase()} ${item.label.toLowerCase()}">
              <div class="icon-sizes">
                <div class="icon-wrapper" style="width: 16px; height: 16px;">
                  <div class="grid-overlay"></div>
                  <svg class="icon" width="16" height="16"><use href="#icon-${item.name}"/></svg>
                </div>
                <div class="icon-wrapper" style="width: 20px; height: 20px;">
                  <div class="grid-overlay"></div>
                  <svg class="icon" width="20" height="20"><use href="#icon-${item.name}"/></svg>
                </div>
                <div class="icon-wrapper" style="width: 24px; height: 24px;">
                  <div class="grid-overlay"></div>
                  <svg class="icon" width="24" height="24"><use href="#icon-${item.name}"/></svg>
                </div>
              </div>
              <div class="icon-meta">
                <div class="icon-name">${item.name}</div>
                <div class="icon-label">${item.label}</div>
                <div class="icon-keywords">${item.keywords.join(', ')}</div>
              </div>
            </div>
          `
            )
            .join('')}
        </div>
      </section>
    `
      )
      .join('')}
  </main>

  <script>
    const themeBtn = document.getElementById('themeToggleBtn');
    themeBtn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      document.documentElement.setAttribute('data-theme', current === 'dark' ? 'light' : 'dark');
    });

    const gridBtn = document.getElementById('toggleGridBtn');
    gridBtn.addEventListener('click', () => {
      document.body.classList.toggle('show-grid');
    });

    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', (e) => {
      const q = e.target.value.toLowerCase().trim();
      const cards = document.querySelectorAll('.icon-card');
      cards.forEach(c => {
        const name = c.getAttribute('data-name');
        const kw = c.getAttribute('data-keywords');
        if (name.includes(q) || kw.includes(q)) {
          c.style.display = 'flex';
        } else {
          c.style.display = 'none';
        }
      });

      // Hide empty categories
      document.querySelectorAll('.category-section').forEach(sec => {
        const visible = sec.querySelectorAll('.icon-card:not([style*="display: none"])');
        sec.style.display = visible.length > 0 ? 'block' : 'none';
      });
    });
  </script>
</body>
</html>`;

  fs.mkdirSync(previewDir, { recursive: true });
  fs.writeFileSync(path.join(previewDir, 'index.html'), html, 'utf-8');
  console.log(`✅ Preview page generated: ${path.join(previewDir, 'index.html')}`);
}

generatePreview();
