// Applies a stored light/dark choice before first paint, so there is no flash. Shared by every design.
export function ThemeScript() {
  return (
    <script
      dangerouslySetInnerHTML={{
        __html: `try{var t=localStorage.getItem("theme");if(t==="dark"||t==="light")document.documentElement.dataset.theme=t}catch(e){}`,
      }}
    />
  );
}
