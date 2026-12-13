import { Fragment } from 'react'
import { profile, flow, services, demos, steps } from './data.js'

function Items({ list }) {
  return (
    <div className="row">
      {list.map(([title, text]) => (
        <div className="box" key={title}>
          <h3>{title}</h3>
          <p>{text}</p>
        </div>
      ))}
    </div>
  )
}

export default function App() {
  return (
    <main>
      <h1>{profile.name}: I take repetitive work off your team’s plate</h1>
      <p>Automations, API integrations and AI tools for brands and early-stage startups.</p>
      <p><a href="#contact">Tell me your most annoying task</a></p>
      <div className="flow">
        {flow.map((step, i) => (
          <Fragment key={step}>
            {i > 0 && <i />}
            <span>{step}</span>
          </Fragment>
        ))}
      </div>

      <h2>What I can do for you</h2>
      <Items list={services} />

      <h2>Demo projects</h2>
      <p>These are concept demos, not client work.</p>
      <Items list={demos} />

      <h2>How we’d work</h2>
      <ol>{steps.map((s) => <li key={s}>{s}</li>)}</ol>

      <h2>About me</h2>
      <p>I’m {profile.name}, a developer who works with {profile.tools}. {profile.background}</p>

      <h2 id="contact">Let’s talk</h2>
      <p>Email {profile.email} or find me on {profile.links}. Tell me what you do by hand every week.</p>
    </main>
  )
}
