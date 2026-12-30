const React = require('react');
const { createRoot } = require('react-dom/client');
require('@fontsource/poppins/400.css');
require('@fontsource/poppins/500.css');
require('@fontsource/poppins/600.css');
require('@fontsource/poppins/700.css');
require('./styles.css');
const h = React.createElement;
const { useEffect, useState } = React;
const roles = ['FrontEnd Developer', 'BackEnd Developer', 'FullStack Web Developer'];
const skillGroups = [
  {
    name: 'Languages',
    skills: [
      { name: 'HTML', icon: '5' },
      { name: 'CSS', icon: '3' },
      { name: 'JavaScript', icon: 'JS' }
    ]
  },
  {
    name: 'Frameworks',
    skills: [
      { name: 'Bootstrap', icon: 'B' },
      { name: 'React.js', icon: '⚛' }
    ]
  },
  {
    name: 'Backend',
    skills: [{ name: 'Node.js', icon: 'N' }]
  },
  {
    name: 'Database',
    skills: [{ name: 'MongoDB', icon: 'M' }]
  }
];
const projects = [
  {
    title: 'PageTurner Bookshop',
    type: 'React · Frontend',
    image: 'assets/bookshop.png',
    liveUrl: 'https://hijazimaryam158-debug.github.io/reactbookshop/'
  },
  {
    title: 'CREATIVE Business Website',
    type: 'HTML · CSS',
    image: 'assets/business.png',
    liveUrl: 'https://hijazimaryam158-debug.github.io/Mariam-Hijazi_Project-1/'
  },
  {
    title: 'Aosis Tech Electronics Website',
    type: 'HTML · CSS · JavaScript',
    image: 'assets/electronics.png',
    liveUrl: 'https://hijazimaryam158-debug.github.io/ElectronicStore/'
  },
  {
    title: 'Booknest Bookshop',
    type: 'HTML · CSS',
    image: 'assets/bookshop2.png',
    liveUrl: 'https://hijazimaryam158-debug.github.io/Project2/'
  }
];
const socials = [
  { name: 'LinkedIn', url: 'https://www.linkedin.com/', icon: 'linkedin' },
  { name: 'Facebook', url: 'https://www.facebook.com/', icon: 'facebook' },
  { name: 'Instagram', url: 'https://www.instagram.com/', icon: 'instagram' }
];
function Icon({ name, size = 20 }) {
  const paths = {
    linkedin: h(
      'path',
      {
        d: 'M5 9v10M5 5v.1M10 19V9h4v1.5c1-2 5-2.4 5 2V19M3.5 5a1.5 1.5 0 1 0 3 0 1.5 1.5 0 0 0-3 0',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 2.3
      }
    ),
    facebook: h(
      'path',
      {
        d: 'M14 21v-8h3l.5-3.5H14V7.3c0-1 .4-1.8 1.9-1.8H18V2.3c-.5-.1-1.7-.3-3.1-.3-3.1 0-5.2 1.9-5.2 5.4v2.1H7V13h2.7v8z',
        fill: 'currentColor'
      }
    ),
    instagram: h(React.Fragment, null,
      h(
        'rect',
        {
          x: 3.5,
          y: 3.5,
          width: 17,
          height: 17,
          rx: 5,
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 1.8
        }
      ),
      h(
        'circle',
        {
          cx: 12,
          cy: 12,
          r: 4,
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 1.8
        }
      ),
      h(
        'circle',
        { cx: 17.2, cy: 6.9, r: 1.1, fill: 'currentColor' }
      )
    ),


    arrow: h(
      React.Fragment,
      null,
      h(
        'circle',
        {
          cx: 12,
          cy: 12,
          r: 9,
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 1.5
        }
      ),
      h(
        'path',
        {
          d: 'M7 12h10m-4-4 4 4-4 4',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 1.5
        }
      )
    ),
    menu: h(
      'path',
      {
        d: 'M3 6h18M3 12h18M3 18h18',
        stroke: 'currentColor',
        strokeWidth: 2,
        strokeLinecap: 'round'
      }
    ),
    close: h(
      'path',
      {
        d: 'm5 5 14 14M19 5 5 19',
        stroke: 'currentColor',
        strokeWidth: 2,
        strokeLinecap: 'round'
      }
    )
  };
  return h(
    'svg',
    { width: size, height: size, viewBox: '0 0 24 24', 'aria-hidden': true },
    paths[name]
  );
}
function SocialLinks() {
  return h(
    'div',
    { className: 'socials' },
    socials.map(social =>
      h(
        'a',
        {
          key: social.name,
          href: social.url,
          target: '_blank',
          rel: 'noreferrer',
          'aria-label': social.name
        },
        h(Icon, { name: social.icon, size: 17 })
      )
    )
  );
}
function Header({ active }) {
  const [open, setOpen] = useState(false);
  const links = [['Home', 'home'], ['Skills', 'skills'], ['Projects', 'projects']];
  return h(
    'header',
    { className: 'header' },
    h(
      'div',
      { className: 'container nav-inner' },
      h(
        'a',
        { className: 'logo', href: '#home', onClick: () => setOpen(false) },
        'PORTFOLIO'
      ),
      h(
        'button',
        {
          className: 'menu-toggle',
          type: 'button',
          'aria-label': open ? 'Close menu' : 'Open menu',
          'aria-expanded': open,
          onClick: () => setOpen(!open)
        },
        h(Icon, { name: open ? 'close' : 'menu', size: 25 })
      ),
      h(
        'nav',
        {
          className: open ? 'navigation open' : 'navigation',
          'aria-label': 'Main navigation'
        },
        links.map(([label, id]) =>
          h(
            'a',
            {
              key: id,
              className: active === id ? 'nav-link active' : 'nav-link',
              href: '#' + id,
              onClick: () => setOpen(false)
            },
            label
          )
        ),
        h(SocialLinks),
        h(
          'a',
          { className: 'connect-nav', href: '#contact', onClick: () => setOpen(false) },
          "Let's Connect"
        )
      )
    )
  );
}
function SpaceBackground() {
  return h(
    'div',
    { className: 'space-background', 'aria-hidden': true },
    h('div', { className: 'glow glow-one' }),
    h('div', { className: 'glow glow-two' }),
    h('div', { className: 'hero-orbit' })
  );
}
function Typewriter() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [letterCount, setLetterCount] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const word = roles[roleIndex];

  useEffect(() => {
    const delay = isDeleting ? 43 : letterCount === word.length ? 1900 : 85;
    const timer = setTimeout(() => {
      if (!isDeleting && letterCount === word.length) {
        setIsDeleting(true);
      } else if (isDeleting && letterCount === 0) {
        setRoleIndex(index => (index + 1) % roles.length);
        setIsDeleting(false);
      } else {
        setLetterCount(count => count + (isDeleting ? -1 : 1));
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [roleIndex, letterCount, isDeleting, word.length]);

  return h('span', { className: 'typed' }, word.slice(0, letterCount));
}
function Hero() {
  return h(
    'section',
    { id: 'home', className: 'hero' },
    h(SpaceBackground),
    h(
      'div',
      { className: 'container hero-inner' },
      h(
        'div',
        { className: 'hero-copy' },
        h(
          'h1',
          { className: 'hero-heading' },
          roles.map(role =>
            h(
              'span',
              { key: role, className: 'heading-sizer', 'aria-hidden': true },
              "Hi! I'm Mariam Hijazi, " + role + '|'
            )
          ),
          h(
            'span',
            { className: 'heading-text' },
            "Hi! I'm Mariam Hijazi, ",
            h(Typewriter)
          )
        ),
        h('p', null, 'Hello Everyone, I have experience in Web Development'),
        h(
          'a',
          { className: 'hero-link', href: '#contact' },
          "Let's Connect",
          h(Icon, { name: 'arrow', size: 22 })
        )
      ),
      h(
        'div',
        { className: 'hero-art' },
        h('img', {
          src: 'assets/developer.svg',
          alt: 'Illustration of a developer working at a computer'
        })
      )
    )
  );
}
function SkillIcon({ skill }) {
  return h(
    'div',
    { className: 'skill-item' },
    h('span', { className: 'skill-icon', 'aria-hidden': true }, skill.icon),
    h('h3', null, skill.name)
  );
}
function Skills() {
  const [activeGroup, setActiveGroup] = useState(skillGroups[0]);

  return h(
    'section',
    { id: 'skills', className: 'skills-section' },
    h(
      'div',
      { className: 'container skills-panel reveal' },
      h('h2', null, 'Skills'),
      h('p', { className: 'section-subtitle' }, 'You Can See My Skills Here'),
      h(
        'div',
        { className: 'skill-tabs', role: 'tablist', 'aria-label': 'Skill categories' },
        skillGroups.map(group =>
          h(
            'button',
            {
              key: group.name,
              type: 'button',
              role: 'tab',
              'aria-selected': activeGroup.name === group.name,
              className: activeGroup.name === group.name ? 'selected' : '',
              onClick: () => setActiveGroup(group)
            },
            group.name
          )
        )
      ),
      h(
        'div',
        { className: 'skill-list', role: 'tabpanel', 'aria-label': activeGroup.name },
        activeGroup.skills.map(skill =>
          h(SkillIcon, { key: skill.name, skill })
        )
      )
    )
  );
}
function ProjectModal({ project, close }) {
  useEffect(() => {
    const onKey = e => {
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [close]);
  return h(
    'div',
    { className: 'modal-backdrop', onClick: close },
    h(
      'div',
      {
        className: 'project-modal',
        role: 'dialog',
        'aria-modal': true,
        'aria-label': project.title,
        onClick: e => e.stopPropagation()
      },
      h(
        'button',
        {
          className: 'modal-close',
          type: 'button',
          'aria-label': 'Close project',
          onClick: close
        },
        h(Icon, { name: 'close' })
      ),
      h('img', { src: project.image, alt: '' }),
      h('h2', null, project.title),
      h('p', null, project.type),
      h(
        'a',
        {
          className: 'project-live-link',
          href: project.liveUrl,
          target: '_blank',
          rel: 'noreferrer'
        },
        'View live project'
      )
    )
  );
}
function Projects() {
  const [selected, setSelected] = useState(null);
  return h(
    'section',
    { id: 'projects', className: 'projects-section' },
    h(
      'div',
      { className: 'container reveal' },
      h('h2', null, 'My Projects'),
      h(
        'div',
        { className: 'project-grid' },
        projects.map(project =>
          h(
            'button',
            {
              className: 'project-card',
              key: project.title,
              type: 'button',
              onClick: () => setSelected(project),
              'aria-label': 'View ' + project.title
            },
            h('img', { src: project.image, alt: '' }),
            h(
              'span',
              { className: 'project-overlay' },
              h('strong', null, project.title),
              h('em', null, project.type)
            )
          )
        )
      )
    ),
    selected &&
      h(ProjectModal, {
        project: selected,
        close: () => setSelected(null)
      })
  );
}
function Contact() {
  const [notice, setNotice] = useState('');
  function submit(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const body = [
      'Name: ' + data.get('first') + ' ' + data.get('last'),
      'Email: ' + data.get('email'),
      'Phone: ' + data.get('phone'),
      '',
      data.get('message')
    ].join('\n');

    window.location.href =
      'mailto:?subject=' +
      encodeURIComponent('Portfolio inquiry') +
      '&body=' +
      encodeURIComponent(body);
    setNotice('Your email app should open with your message.');
  }
  const fields = [
    ['first', 'First Name', 'text'],
    ['last', 'Last Name', 'text'],
    ['email', 'Email Address', 'email'],
    ['phone', 'Phone No.', 'tel']
  ];
  return h(
    'section',
    { id: 'contact', className: 'contact-section' },
    h(
      'div',
      { className: 'container contact-inner reveal' },
      h('img', {
        className: 'contact-art',
        src: 'assets/contact-art.svg',
        alt: ''
      }),
      h(
        'form',
        { className: 'contact-form', onSubmit: submit },
        h('h2', null, 'Get In Touch'),
        h(
          'div',
          { className: 'form-grid' },
          fields.map(([name, label, type]) =>
            h('input', {
              key: name,
              name,
              type,
              placeholder: label,
              'aria-label': label,
              required: name !== 'phone'
            })
          )
        ),
        h('textarea', {
          name: 'message',
          placeholder: 'Message',
          'aria-label': 'Message',
          required: true
        }),
        h(
          'button',
          { className: 'send-button', type: 'submit' },
          'Send'
        ),
        notice &&
          h(
            'p',
            { className: 'form-notice', role: 'status' },
            notice
          )
      )
    )
  );
}
function Footer() {
  const [message, setMessage] = useState('');
  function subscribe(e) {
    e.preventDefault();
    const email = new FormData(e.currentTarget).get('email');
    try {
      localStorage.setItem('portfolio-subscription', email);
      setMessage('Email saved on this device.');
    } catch {
      setMessage('Unable to save your email on this device.');
    }
  }
  return h(
    'footer',
    { className: 'footer' },
    h(
      'div',
      { className: 'container' },
      h(
        'div',
        { className: 'subscribe-box reveal' },
        h('h3', null, 'See My Projects At Once & leave Here Your E-mail Address , Yasta'),
        h(
          'form',
          { onSubmit: subscribe, className: 'subscribe-form' },
          h(
            'div',
            { className: 'subscribe-input' },
            h('input', {
              type: 'email',
              name: 'email',
              placeholder: 'Email Address Yasta',
              'aria-label': 'Email address',
              required: true
            }),
            h('button', { type: 'submit' }, 'Submit')
          ),
          message && h('p', { role: 'status' }, message)
        )
      ),
      h(
        'div',
        { className: 'footer-bottom' },
        h('a', { className: 'logo', href: '#home' }, 'PORTFOLIO'),
        h(
          'div',
          { className: 'footer-right' },
          h(SocialLinks),
          h(
            'small',
            null,
            '--Copyrights 2016-- All Rights Reserved here By Mariam Hijazi'
          )
        )
      )
    )
  );
}
function App() {
  const [active, setActive] = useState('home');
  useEffect(() => {
    function update() {
      const marker = window.scrollY + 110;
      let current = 'home';
      for (const id of ['home', 'skills', 'projects', 'contact']) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= marker) current = id;
      }
      setActive(current);
    }
    window.addEventListener('scroll', update, { passive: true });
    update();
    const observer = new IntersectionObserver(
      entries =>
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.08 }
    );
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => {
      window.removeEventListener('scroll', update);
      observer.disconnect();
    };
  }, []);
  return h(
    React.Fragment,
    null,
    h(Header, { active }),
    h('main', null, h(Hero), h(Skills), h(Projects), h(Contact)),
    h(Footer)
  );
}
createRoot(document.getElementById('root')).render(h(App));
