/**
 * 「暮色粉蓝」主题专属氛围层:
 * 左下樱粉暮光、右上月色蓝光晕,以及一层缓慢闪烁的星野。
 * 仅在 data-theme="dusk" 时显现(由 CSS 控制透明度)。
 */
export default function DuskAmbient() {
  return (
    <>
      <div className="dusk-glow dusk-glow-pink" aria-hidden="true" />
      <div className="dusk-glow dusk-glow-blue" aria-hidden="true" />
      <div className="dusk-stars" aria-hidden="true">
        <div className="dusk-stars-inner" />
      </div>
    </>
  );
}
