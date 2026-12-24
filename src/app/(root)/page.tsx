import { langNames, langs } from "@/content/site";

// Picks a language on the device, then sends the visitor to /en/, /pl/ or /uk/.
// Search engines and visitors without scripts get plain links.
const pick = `(function(){try{
var s=localStorage.getItem('lang'),l=null;
if(s==='en'||s==='pl'||s==='uk'){l=s}else{
var n=navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language||'en'];
for(var i=0;i<n.length;i++){var c=String(n[i]).toLowerCase().slice(0,2);
if(c==='uk'){l='uk';break}if(c==='pl'){l='pl';break}if(c==='en'){l='en';break}}}
location.replace('/'+(l||'en')+'/'+location.search+location.hash)}catch(e){location.replace('/en/')}})();`;

export default function Page() {
  return (
    <main className="redirect">
      <script dangerouslySetInnerHTML={{ __html: pick }} />
      <p>Maksym Shepeta</p>
      <ul>
        {langs.map((l) => (
          <li key={l}>
            <a href={`/${l}/`} hrefLang={l}>
              {langNames[l]}
            </a>
          </li>
        ))}
      </ul>
    </main>
  );
}
