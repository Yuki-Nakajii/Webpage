// ===== 全体図の表示切り替え（モバイル/PC） =====
const isMobileLite = window.matchMedia('(max-width: 680px)').matches;

if (isMobileLite) {
  const diagramFrame = document.querySelector('.diagram-frame');
  const mermaidBlock = diagramFrame ? diagramFrame.querySelector('.mermaid') : null;

  if (diagramFrame && mermaidBlock) {
    mermaidBlock.style.display = 'none';

    const note = document.createElement('p');
    note.className = 'diagram-lite-note';
    note.textContent = 'スマホ表示では軽量化のため、全体図を簡略表示しています。';

    const list = document.createElement('ul');
    list.className = 'diagram-lite-list';
    list.innerHTML = [
      '<li>生成AI: Microsoft 365 Copilot / Claude / GitHub Copilot</li>',
      '<li>生成AIの利用方法：VBAで自動化（VBAの役割 / 依頼例 / 自動作成例 / エラー修正）</li>'
    ].join('');

    diagramFrame.append(note, list);
  }
} else {
  // 閉じた<details>内では描画サイズが崩れるため、初めて開いた時に描画する
  const overview = document.getElementById('overview');
  let rendered = false;

  const renderDiagram = () => {
    if (rendered || !window.mermaid || !overview.open) return;
    rendered = true;
    window.mermaid.run({ querySelector: '.mermaid' });
  };

  // バージョンを固定し、SRI（整合性検証）を付与してCDN改ざんのリスクを低減
  const mermaidScript = document.createElement('script');
  mermaidScript.src = 'https://cdn.jsdelivr.net/npm/mermaid@11.17.2/dist/mermaid.min.js';
  mermaidScript.integrity = 'sha384-EOXBFmc3gx5mb+vn0vPvvGqACToJD24hhacX5Yx+8NUUQrHIle/Qi5Bg9o3zKwW2';
  mermaidScript.crossOrigin = 'anonymous';
  mermaidScript.async = true;
  mermaidScript.onload = () => {
    window.mermaid.initialize({
      startOnLoad: false,
      theme: 'base',
      flowchart: { useMaxWidth: true }
    });
    renderDiagram();
  };
  document.body.appendChild(mermaidScript);

  overview.addEventListener('toggle', renderDiagram);
}

// ===== プロンプト例のコピー機能 =====
document.querySelectorAll('.copy-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const promptItem = btn.closest('.prompt-item');
    let text = '';

    if (promptItem) {
      text = promptItem.querySelector('[data-copy-text]').innerText.trim();
    } else {
      const callout = btn.closest('.callout');
      const clone = callout.cloneNode(true);
      clone.querySelectorAll('.copy-btn').forEach(button => button.remove());
      text = clone.innerText.trim();
    }

    navigator.clipboard.writeText(text).then(() => {
      btn.textContent = '✓ コピーしました';
      setTimeout(() => btn.textContent = 'コピー', 2000);
    });
  });
});
