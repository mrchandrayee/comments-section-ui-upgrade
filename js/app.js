const seed = {
  basic: [
    {name:"Veronica",initial:"V",avatar:"avatar-v",time:"2h ago",text:"This is really helpful. Thanks for sharing.",likes:255},
    {name:"Andrew",initial:"A",avatar:"avatar-a",time:"1h ago",text:"Great work! I love the design.",likes:18}
  ],
  premium: [
    {name:"Veronica",initial:"V",avatar:"avatar-v",time:"2h ago",text:"This is really helpful. Thanks for sharing.",likes:255},
    {name:"Andrew",initial:"A",avatar:"avatar-a",time:"1h ago",text:"Great work! I love the design.",likes:18,reply:true}
  ]
};
const state = { basic: structuredClone(seed.basic), premium: structuredClone(seed.premium) };
const escapeHTML = value => value.replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

function commentMarkup(item, premium, index) {
  const id = `${premium ? "premium" : "basic"}-${index}`;
  if (!premium) return `<article class="basic-comment"><div class="avatar ${item.avatar}">${escapeHTML(item.initial)}</div><div><b>${escapeHTML(item.name)} <small>· ${item.time}</small></b><p>${escapeHTML(item.text)}</p><div class="actions"><button data-like="${id}">♡ <span>${item.likes}</span></button><button type="button" data-reply="${id}">↩ Reply</button></div></div></article>`;
  return `<article class="premium-comment ${item.reply ? "reply" : ""}"><div class="avatar ${item.avatar}">${escapeHTML(item.initial)}</div><div class="comment-bubble"><div class="comment-meta"><b>${escapeHTML(item.name)} <span class="verified">✓</span></b><small>${item.time}</small><button class="more" aria-label="More options">···</button></div><p>${escapeHTML(item.text)}</p><div class="actions"><button data-like="${id}">♥ <span>${item.likes}</span></button><button type="button" data-reply="${id}">↩ Reply</button></div></div></article>`;
}
function render(kind) {
  const list = state[kind];
  const target = document.getElementById(`${kind}-list`);
  target.innerHTML = list.map((item,i)=>commentMarkup(item,kind==="premium",i)).join("");
  document.getElementById(`${kind}-count`).textContent = list.length;
}
document.querySelectorAll(".comment-form").forEach(form=>{
  form.addEventListener("submit",event=>{
    event.preventDefault();
    const kind=form.dataset.form, input=form.elements.comment, text=input.value.trim();
    if(!text)return;
    state[kind].push({name:"You",initial:"Y",avatar:"guest",time:"just now",text,likes:0});
    render(kind); input.value="";
  });
});
document.addEventListener("click",event=>{
  const like=event.target.closest("[data-like]");
  if(like){
    const [kind,index]=like.dataset.like.split("-");
    const item=state[kind][Number(index)];
    if(item){item.likes++;render(kind);}
  }
  const reply=event.target.closest("[data-reply]");
  if(reply){
    const kind=reply.dataset.reply.split("-")[0];
    const input=document.querySelector(`[data-form="${kind}"] input`);
    input.value="@reply "; input.focus(); input.setSelectionRange(input.value.length,input.value.length);
  }
});
document.getElementById("sort").addEventListener("change",event=>{
  const mode=event.target.value;
  state.premium.sort((a,b)=>mode==="recent" ? (a.time==="just now"?-1:0) : (a.time==="just now"?1:0));
  render("premium");
});
render("basic");render("premium");
