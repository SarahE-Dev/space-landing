export default function SectionRule() {
  return (
    <div aria-hidden className="relative z-10 h-px overflow-hidden bg-white/[0.04]">
      <div className="section-rule-beam absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-cyan-300/70 to-transparent" />
    </div>
  )
}
