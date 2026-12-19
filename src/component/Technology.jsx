const specs = [
  ['Sticks', 'Smooth and made to last'],
  ['Triggers', 'Choose a short or long press'],
  ['Connection', 'Wireless or USB-C cable'],
  ['Profiles', 'Save settings for each game'],
]

export default function Technology() {
  return (
    <section className="tech" id="technology">
      <div>
        <h2>Set it up your way</h2>
        <p>Change the settings once. The controller saves them.</p>
      </div>
      <dl>
        {specs.map(([name, text]) => (
          <div key={name}><dt>{name}</dt><dd>{text}</dd></div>
        ))}
      </dl>
    </section>
  )
}
