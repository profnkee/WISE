import PageHeader from '../components/PageHeader'
import Container from '../components/Container'
import SectionHeading from '../components/SectionHeading'

const PACKAGES = [
  { name: 'Diamond', price: 'Rs. 3,00,000' },
  { name: 'Platinum', price: 'Rs. 2,00,000' },
  { name: 'Gold', price: 'Rs. 1,50,000' },
  { name: 'Silver', price: 'Rs. 1,00,000' },
  { name: 'Bronze', price: 'Rs. 75,000' },
  { name: 'Exhibition', price: 'Rs. 20,000' },
]

// One row per inclusion: label, then a value for each package in PACKAGES order.
// true = included, '' = not included, anything else is shown as text.
const INCLUSIONS = [
  ['Exhibit space during the conclave (3 × 2)', '5', '4', '3', '2', '1', '1'],
  ['Name and logo on conference banner', true, true, true, true, true, true],
  ['Logo on conference badge', true, true, true, true, true, true],
  ['Logo appearance on conference website', true, true, true, true, '', ''],
  ['Opportunity to place a company banner near the speaker’s podium', true, true, true, true, '', ''],
  ['Opportunity to place a company banner at the conference venue', true, true, true, true, '', ''],
  ['Opportunity to place a company banner at the conference dining venue', '5', '4', '3', '2', '1', ''],
  ['Complimentary conference banquet tickets', '5', '4', '3', '2', '1', ''],
  ['Session opportunity during conference', '20 min', '15 min', '10 min', '05 min', '', ''],
  ['Company-provided promotional items in the conference bag', true, true, true, true, '', ''],
  ['Advertisement in the conference brochure', 'Full page', 'Half page', 'Quarter page', 'Logo', 'Logo', ''],
  ['Web link from conference website', true, true, true, true, true, true],
  ['Acknowledgement during closing session', true, true, true, true, true, true],
]

const OTHER_OPTIONS = [
  'Acknowledgements during closing session',
  'Keynote speech, plenary talk, panel discussion',
  'Awards: best paper, best student paper, best industrial/application paper',
  'Conference social events: coffee breaks, reception, banquet',
  'Registration gifts: branded company gifts — notebooks, pens, USB disks, etc.',
  'Network support',
  'Other options specified by the sponsors will be considered',
]

export default function Sponsorship() {
  return (
    <div>
      <PageHeader eyebrow="Partnerships" title="Sponsorship" />
      <Container className="py-16">
        <p className="max-w-3xl text-justify leading-relaxed text-slate-600">
          We invite companies, research organizations, and academic institutes to become Technical and
          Financial Sponsors of this IEEE technically-sponsored international event — the 1st Conference on
          WIE-RISE: Revolutionizing Innovation in Smart Engineering, organized by the Department of Electrical
          Engineering, National Institute of Technology Jamshedpur, Jharkhand, India during 01–03 April, 2027.
        </p>

        <div className="mt-16">
          <SectionHeading eyebrow="Process" title="SOP for Donations / Sponsorship" />
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 p-6 shadow-sm">
              <h4 className="font-semibold text-navy-950">1. Objective</h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                To define the SOP and manage payments related to donations/sponsorship under two designated
                payment categories in the SBI Collect portal:
              </p>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                <li className="flex gap-2"><span className="font-semibold text-navy-700">01.</span> Donation (Alumni Contributor)</li>
                <li className="flex gap-2"><span className="font-semibold text-navy-700">02.</span> Sponsorship</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-sm text-slate-600 shadow-sm">
              Payment can be made via the official SBI Collect payment gateway. Scan the QR code or use the
              payment link provided by the organizing committee to complete your contribution securely.
            </div>
          </div>
        </div>

        <div className="mt-16">
          <SectionHeading eyebrow="Tiers" title="Sponsorship Packages" />
          <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full min-w-[820px] border-collapse text-sm">
              <thead>
                <tr className="bg-navy-950 text-white">
                  <th className="px-5 py-4 text-left font-display text-base font-normal tracking-wide">
                    Package Inclusions
                  </th>
                  {PACKAGES.map((p) => (
                    <th key={p.name} className="px-3 py-4 text-center align-top">
                      <span className="block font-display text-base font-normal tracking-wide">{p.name}</span>
                      <span className="mt-1 block whitespace-nowrap text-xs font-semibold text-sky-300">{p.price}</span>
                      <span className="block text-[11px] font-normal text-slate-300">+ 18% GST</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {INCLUSIONS.map(([label, ...values], i) => (
                  <tr key={label} className={i % 2 ? 'bg-slate-50' : 'bg-white'}>
                    <th scope="row" className="px-5 py-3 text-left font-medium text-navy-950">
                      {label}
                    </th>
                    {values.map((v, j) => (
                      <td key={j} className="px-3 py-3 text-center text-slate-700">
                        {v === true ? (
                          <svg
                            className="mx-auto h-5 w-5 text-navy-700"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                            aria-label="Included"
                          >
                            <path
                              fillRule="evenodd"
                              d="M16.704 5.29a1 1 0 010 1.42l-7.5 7.5a1 1 0 01-1.414 0l-3.5-3.5a1 1 0 111.414-1.42L8.5 12.086l6.79-6.796a1 1 0 011.414 0z"
                              clipRule="evenodd"
                            />
                          </svg>
                        ) : v ? (
                          <span className="font-semibold">{v}</span>
                        ) : (
                          <span className="text-slate-300" aria-label="Not included">—</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-slate-600">
            <span className="font-semibold text-navy-950">Delegate participation:</span> Rs. 3,000 + 18% GST per
            delegate.
          </p>
        </div>

        <div className="mt-16">
          <SectionHeading eyebrow="More Ways to Partner" title="Other Sponsorship Options" />
          <ul className="mt-6 grid gap-3 text-slate-600 sm:grid-cols-2">
            {OTHER_OPTIONS.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-navy-700" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </div>
  )
}
