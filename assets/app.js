const titles={overview:"Genel Bakış",projects:"Projeler",github:"GitHub",cloudflare:"Cloudflare",pages:"Sayfa Yönetimi",remote:"Uzaktan Kontrol"};
const descriptions={
projects:["Projeler","Henüz merkezi listeye proje eklenmedi.","Yeni projeler yalnızca doğrulanmış GitHub ve Cloudflare bağlantılarıyla kaydedilecek."],
github:["GitHub bağlantısı","GitHub API bağlantısı henüz yapılandırılmadı.","Depo listesi, dal ve dosya inceleme, dağıtım geçmişi ve kontrollü depo silme bu alanda yer alacak."],
cloudflare:["Cloudflare bağlantısı","Cloudflare API bağlantısı henüz yapılandırılmadı.","Pages, Workers, D1, DNS ve yayın durumları bu alanda görüntülenecek."],
pages:["Sayfa Yönetimi","İçerik editörü henüz etkin değil.","Bu modül yalnızca seçilen ÇAĞBAŞ sitesinin sayfalarını kod yazmadan oluşturup düzenlemek için kullanılacak."],
remote:["Uzaktan Uygulama Kontrolü","İstemci lisans kontrol altyapısı henüz bağlanmadı.","Kurulu uygulamalar çevrimiçi olduğunda yetki durumunu kontrol edecek; çevrimdışıyken komut anında ulaşmayacak."]
};
function show(view){document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.view===view));document.getElementById("page-title").textContent=titles[view]||"Genel Bakış";const root=document.getElementById("view");if(view==="overview"){location.hash="";location.reload();return;}const d=descriptions[view]||descriptions.projects;root.innerHTML='<div class="welcome"><div><span class="eyebrow">ÇAĞBAŞ CONTROL CENTER</span><h2>'+d[0]+'</h2><p>'+d[1]+'</p></div><div class="welcome-mark">ÇAĞBAŞ<span>CONTROL</span></div></div><div class="notice"><b>Modül durumu</b><span>'+d[2]+'</span></div>';location.hash=view;}
document.querySelectorAll("[data-view]").forEach(b=>b.addEventListener("click",()=>show(b.dataset.view)));
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>show(b.dataset.go)));
if(location.hash&&titles[location.hash.slice(1)])show(location.hash.slice(1));