// File or cover, title, tags, date (YYYY-MM-DD), width, height, { link, youtube or bilibili }
// Set link to the project URL. An empty link hides "Open project".
const works = [
  ['final (compessed size).png','New York County Cup 2026',['Tournaments','Stream','Forum','Banners'],'2026-05-15',1920,1080,{link:'https://osu.ppy.sh/community/forums/topics/2206326'}],
  ['sm2.png','Soundwave Mania 2',['Tournaments','Stream'],'2025-06-24',1920,1080,{link:'https://osu.ppy.sh/community/forums/topics/2067944'}],
  ['fifth-fixed.jpg','GBC 2025 Autumn',['Tournaments','Forum','Sheet','Badges','Skin'],'2025-10-19',5333,1600,{link:'https://osu.ppy.sh/community/forums/topics/2135606'}],
  ['skingfx.png','Full Force Scramble',['Tournaments','Skin'],'2026-08-28',1920,1080,{link:'https://osu.ppy.sh/community/forums/topics/2235617'}],
  ['banner3.png','The Third Impact',['Tournaments','Forum'],'2026-02-21',13313,4438,{link:'https://osu.ppy.sh/community/forums/topics/2158377'}],
  ['bg-main.png','Gambling Gulag League 2',['Tournaments','Stream'],'2026-05-01',1920,1080,{link:'https://osu.ppy.sh/community/forums/topics/2176063'}],
  ['nyss.png','New York State Showdown 2025',['Tournaments','Stream'],'2025-06-10',1920,1080,{link:'https://osu.ppy.sh/community/forums/topics/2090778'}],
  ['banner-01-01.png','GBC 2026 Summer',['Tournaments','Forum','Polygraph','Skin'],'2026-06-21',1536,448,{link:'https://docs.qq.com/sheet/DTXVtb0RvY3dUR0xV'}],
  ['ATFmain4.png','Advanced Taiko Frontier #1',['Tournaments','Skin','Forum'],'2026-02-04',1920,660,{link:'https://taiko-frontier.vercel.app/en/atf1'}],
  ['NCC-str-sn.png','Nightcore Cup',['Tournaments','Stream','Forum','Banners'],'2026-02-01',1920,1080,{link:'https://osu.ppy.sh/community/forums/topics/2173714'}],
  ['main-banner.png','osu! PSTU CUP 2026',['Tournaments','Stream','Forum','Banners'],'2026-10-19',1200,500,{link:'https://osu.ppy.sh/community/forums/topics/2254527'}],
  ['Banner-map.png','Drum And Bass Enjoyers Cup 4',['Tournaments','Forum'],'2025-03-24',2048,470,{link:'https://osu.ppy.sh/community/forums/topics/2045040'}],
  ['shalu-main-banner.png','Shalu’s Casual Tournament 2',['Tournaments','Stream','Forum','Banners'],'2025-05-03',3195,1065,{link:'https://osu.ppy.sh/community/forums/topics/2074239'}],
  ['qual-nm5.png','Strongest ASCII Battlegrounds',['Tournaments','Stream','Banners'],'2025-08-16',1320,420,{link:'https://osu.ppy.sh/community/forums/topics/2104987'}],
  ['1st.png',"Dreaxkom's 6 Digit Battle Royale",['Tournaments','Stream','Forum','Banners'],'2025-09-30',1920,640,{link:'https://osu.ppy.sh/community/forums/topics/2135606'}],
  ['gbc-2025-summer.jpg','GBC 2025 Summer',['Tournaments','VFX','Sheet'],'2025-02-25',16,9,{bilibili:'BV18z7SzDEAX',link:'https://osu.ppy.sh/community/forums/topics/2045815'}],
  ['nmwc-2026.jpg','Newcomers Mania World Cup 2026',['Tournaments','VFX'],'2026-12-17',16,9,{youtube:'lyFWXUApb8M',link:'https://osu.ppy.sh/community/forums/topics/2246833?n=1'}],
  ['fins-all-mode.jpg',"Fin's All Mode Event",['Tournaments','VFX','Badges'],'2026-05-28',16,9,{youtube:'1B2TSpMVVKg',link:'https://osu.ppy.sh/community/forums/topics/2192013'}],
  ['tdr.png',"The Reaper Cup",['Tournaments','Forum','Stream'],'2026-12-14',1920,1080,{link:'https://osu.ppy.sh/community/forums/topics/2257279'}],
  ['main-banner-01.png',"osu! Love Live! Tournament 3",['Tournaments','Forum','Sheet'],'2026-08-18',2627,834,{link:'https://osu.ppy.sh/community/forums/topics/2268527'}]
]

const $ = selector => document.querySelector(selector)
const mobile = matchMedia('(max-width:760px)')
let selected = 'All'
let sortMode = 'date-desc'
const compareName = (a,b) => a[1].localeCompare(b[1],'en',{sensitivity:'base',numeric:true})
const compareDate = (a,b) => a[3].localeCompare(b[3]) || compareName(a,b)
$('#total').textContent = works.length

function thumbnail(file) {
  return `thumbs/${file.replace(/\.\w+$/,'.jpg')}`
}

const latest = [...works].sort(compareDate).at(-1)
const latestImage = $('#latest img')
latestImage.src = thumbnail(latest[0])
latestImage.alt = latest[1]
$('#latest').onclick = () => showWork(latest,latestImage)

function labels(tags) {
  return tags.map(tag => {
    const label = document.createElement('span')
    label.textContent = tag
    return label
  })
}

const reduced = matchMedia('(prefers-reduced-motion: reduce)')
function enter(node, delay = 0) {
  if (reduced.matches) return
  node.animate([
    {opacity:0,transform:'translateY(28px)'},
    {opacity:1,transform:'translateY(0)'}
  ],{duration:540,delay,easing:'cubic-bezier(.2,.7,.25,1)',fill:'backwards'})
}

const reveal = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue
    reveal.unobserve(entry.target)
    enter(entry.target,Number(entry.target.dataset.delay))
  }
})

function animateGallery(initial = false) {
  for (const card of document.querySelectorAll('.card')) {
    const index = Number(card.dataset.index)
    card.dataset.delay = initial && card.getBoundingClientRect().top < innerHeight
      ? 240 + Math.min(index,10)*45 : (index % 3)*45
    reveal.observe(card)
  }
}

function render() {
  const items = works.filter(work => selected === 'All' || work[2].includes(selected))
  items.sort(sortMode.startsWith('date') ? compareDate : compareName)
  if (sortMode.endsWith('desc')) items.reverse()
  const widths = mobile.matches ? [1.44,1] : [1.44,1,1.12]
  const columns = widths.map(() => {
    const column = document.createElement('div')
    column.className = 'column'
    return column
  })
  const heights = widths.map(() => 0)
  items.forEach((work,i) => {
    const [file,title,tags,,width,height,options = {}] = work
    const ratio = width / height
    const col = heights.indexOf(Math.min(...heights))
    const card = document.createElement('button')
    card.className = 'card'
    card.dataset.index = i
    card.style.setProperty('--ratio',ratio)
    card.setAttribute('aria-haspopup','dialog')
    const img = new Image()
    img.alt = title
    img.loading = i < 5 ? 'eager' : 'lazy'
    img.src = thumbnail(file)
    const badges = document.createElement('span')
    badges.className = 'labels'
    badges.append(...labels(tags))
    if (options.youtube || options.bilibili) {
      const cover = document.createElement('span')
      cover.className = 'video-cover'
      img.alt = `${title} — Video`
      cover.append(img)
      card.append(cover)
    } else {
      card.append(img)
    }
    card.append(badges)
    card.onclick = () => showWork(work,img)
    columns[col].append(card)
    heights[col] += widths[col]/ratio + (mobile.matches ? .36 : .24)
  })
  document.querySelectorAll('.card').forEach(card => reveal.unobserve(card))
  $('#gallery').replaceChildren(...columns)
  if ($('#loader').classList.contains('done')) animateGallery()
}

const sheet = $('#filter-sheet')
const filters = $('#filters')
const project = $('#project')
const sortToggle = $('#sort-toggle')
function setSortingOpen(open) {
  sortToggle.setAttribute('aria-expanded',open)
}
sortToggle.onclick = () => setSortingOpen(sortToggle.getAttribute('aria-expanded') !== 'true')
const sortOptions = document.querySelectorAll('[data-sort]')
function updateSortControls() {
  for (const option of sortOptions) {
    const active = option.dataset.sort === sortMode
    option.setAttribute('aria-pressed',active)
    if (active) sortToggle.textContent = option.textContent
  }
  sortToggle.classList.add('has-sort')
}
updateSortControls()
for (const option of sortOptions) {
  option.onclick = () => {
    sortMode = option.dataset.sort
    updateSortControls()
    setSortingOpen(false)
    if (mobile.matches) sortToggle.focus({preventScroll:true})
    render()
    if ($('.heading').getBoundingClientRect().top < 0) $('.heading').scrollIntoView()
  }
}
for (const event of ['pointerdown','focusin']) {
  document.addEventListener(event,e => {
    if (!$('#sort').contains(e.target)) setSortingOpen(false)
  })
}
$('#sort').onkeydown = event => {
  if (event.key === 'Escape' && mobile.matches) {
    setSortingOpen(false)
    sortToggle.focus()
  }
}
function placeFilters() {
  if (sheet.open) sheet.close()
  setSortingOpen(false)
  const target = mobile.matches ? sheet : $('.categories')
  target.append($('#tags'))
}
placeFilters()
const tagsPanel = $('#tags')
function updateFilterFade() {
  const remaining = tagsPanel.scrollHeight - tagsPanel.clientHeight - tagsPanel.scrollTop
  tagsPanel.style.setProperty('--fade',Math.min(1,Math.max(0,remaining - 1)/100))
}
tagsPanel.addEventListener('scroll',updateFilterFade,{passive:true})
new ResizeObserver(updateFilterFade).observe(tagsPanel)
filters.onclick = () => {
  sheet.showModal()
  filters.setAttribute('aria-expanded','true')
  const active = $('#tags [aria-pressed=true]')
  active.focus({preventScroll:true})
  tagsPanel.scrollTop = active.offsetTop - tagsPanel.offsetTop - tagsPanel.clientHeight / 3
  updateFilterFade()
}
sheet.onclose = () => filters.setAttribute('aria-expanded','false')
$('#dismiss').onclick = () => sheet.close()
sheet.onclick = event => {
  if (event.target !== sheet) return
  const {top,left,right} = sheet.getBoundingClientRect()
  if (event.clientY < top || event.clientX < left || event.clientX > right) sheet.close()
}

for (const tag of new Set(['All',...works.flatMap(work => work[2])])) {
  const button = document.createElement('button')
  button.textContent = tag
  button.setAttribute('aria-pressed',selected === tag)
  button.onclick = () => {
    selected = tag
    $('#tags [aria-pressed=true]').setAttribute('aria-pressed',false)
    button.setAttribute('aria-pressed',true)
    filters.toggleAttribute('data-active',tag !== 'All')
    $('#filters span').textContent = tag === 'All' ? 'Filters' : tag
    if (sheet.open) sheet.close()
    render()
    if ($('.heading').getBoundingClientRect().top < 0) $('.heading').scrollIntoView()
  }
  $('#tags').append(button)
}

function expand(open) {
  $('#description').inert = !open
  $('#expand').textContent = open ? 'Less info' : 'More info'
  $('#expand').setAttribute('aria-expanded',open)
}
function showWork([file,title,tags,date,width,height,options = {}],image) {
  $('#preview').style.aspectRatio = `${width} / ${height}`
  $('#name').textContent = title
  $('#category').replaceChildren(...labels(tags))
  $('#year').textContent = date
  const link = $('#description a')
  const projectLink = $('#project-link')
  if (options.link) projectLink.href = options.link
  else projectLink.removeAttribute('href')
  const video = options.youtube || options.bilibili
  if (video) {
    const platform = options.youtube ? 'YouTube' : 'Bilibili'
    const id = encodeURIComponent(video)
    const player = document.createElement('iframe')
    player.title = `${title} — ${platform}`
    player.referrerPolicy = 'strict-origin-when-cross-origin'
    player.dataset.cover = thumbnail(file)
    player.allow = 'fullscreen; picture-in-picture; encrypted-media'
    player.allowFullscreen = true
    player.src = options.youtube
      ? `https://www.youtube-nocookie.com/embed/${id}?playsinline=1`
      : `https://player.bilibili.com/player.html?bvid=${id}&page=1&autoplay=0&danmaku=0`
    $('#preview').replaceChildren(player)
    link.href = options.youtube
      ? `https://www.youtube.com/watch?v=${id}`
      : `https://www.bilibili.com/video/${id}`
    link.textContent = `Watch on ${platform} ↗`
  } else {
    link.href = `works/${file}`
    link.textContent = 'Open original ↗'
    const preview = link.cloneNode(false)
    preview.append(image.cloneNode())
    $('#preview').replaceChildren(preview)
  }
  expand(Boolean(video))
  project.showModal()
  project.scrollTop = 0
  enter(project)
}
project.onclose = () => {
  if (!project.open) $('#preview').replaceChildren()
}
// Some preview hosts prohibit third-party frames. Keep the video accessible there.
document.addEventListener('securitypolicyviolation', event => {
  const player = $('#preview iframe')
  if (!player || !event.blockedURI.startsWith(new URL(player.src).origin)) return
  const fallback = $('#description a').cloneNode(false)
  fallback.className = 'video-cover'
  fallback.setAttribute('aria-label',`Watch ${player.title}`)
  const cover = new Image()
  cover.alt = ''
  cover.src = player.dataset.cover
  fallback.append(cover)
  player.replaceWith(fallback)
})
$('#expand').onclick = () => expand($('#description').inert)
$('#close').onclick = () => project.close()
project.onclick = event => {
  if (event.target === project) project.close()
}
mobile.addEventListener('change',placeFilters)
mobile.addEventListener('change',render)
render()

const ready = Promise.allSettled([
  document.fonts.ready,$('.avatar').decode(),latestImage.decode(),
  ...Array.from(document.querySelectorAll('header img'),img => img.decode()),
  ...Array.from(document.querySelectorAll('.card img[loading=eager]'),img => img.decode()),
  new Promise(resolve => setTimeout(resolve,1050))
])
Promise.race([ready,new Promise(resolve => setTimeout(resolve,5000))]).then(() => {
  $('#loader').classList.add('done')
  if (reduced.matches) return
  animateGallery(true)
  enter($('header'))
  if (!mobile.matches) enter($('nav'),60)
  enter($('h1'),90)
  enter($('main'),100)
  document.querySelectorAll('#about-title, .avatar, .identity, .profile dl > div, #latest, .heading h2, #filters, aside, aside #tags button').forEach((el,i) => enter(el,130+i*35))
  document.querySelectorAll('footer > *').forEach((el,i) => {
    el.dataset.delay = i*55
    reveal.observe(el)
  })
})
