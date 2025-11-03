import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function initScrollAnimations ({ manager }) {
  // create tall scroll area to drive chapters
  const doc = document.documentElement
  const body = document.body
  const container = document.getElementById('app')
  // create scroll sections
  const wrapper = document.createElement('div')
  wrapper.className = 'scroll-wrapper'
  wrapper.innerHTML = `
    <section class="chapter" data-chapter="0"></section>
    <section class="chapter" data-chapter="1"></section>
    <section class="chapter" data-chapter="2"></section>
  `
  container.appendChild(wrapper)

  const sections = wrapper.querySelectorAll('.chapter')
  sections.forEach((sec, i) => {
    ScrollTrigger.create({
      trigger: sec,
      start: 'top center',
      end: 'bottom center',
      onEnter: () => manager.setChapter(i),
      onEnterBack: () => manager.setChapter(i)
    })
  })
}
