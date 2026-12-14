/**
 * Editable site content
 * ---------------------
 * Change contact links, projects, and publications here.
 * Page introductions live in src/pages/*.astro so the HTML stays readable.
 * Photographs: the web JPEGs live in public/images/. Originals stay in the
 * media folders at the project root. See the comment on each image below.
 *
 * Facts below are taken from K.Perez_fullCV_2026 and public SETI Institute
 * and Steward Observatory profiles. Do not add titles, metrics, or results
 * that are not documented.
 */

export const site = {
  name: 'Karen I. Perez',
  // Replace this before Cloudflare Pages goes live. It sets canonical URLs,
  // Open Graph URLs, the sitemap, and robots.txt.
  url: 'https://example.com',
  email: 'kperez [at] seti [dot] org',
  // The 2026 CV also lists kareniperez@arizona.edu and kip2105@columbia.edu.
  cv: '/request-cv/',
  links: {
    linkedin: 'https://www.linkedin.com/in/karen-perez-5a7a88bb',
    orcid: 'https://orcid.org/0000-0002-6341-4548',
    github: 'https://github.com/k-perez',
    seti: 'https://www.seti.org/people/karen-perez/',
    steward: 'https://astro.arizona.edu/person/karen-perez',
    caminosEmail: 'mailto:caminoscientificos@gmail.com',
    caminosInstagram: 'https://www.instagram.com/caminoscientificos/',
  },
};

export const nav = [
  { href: '/projects', label: 'Projects' },
  { href: '/leadership', label: 'Leadership' },
  { href: '/research', label: 'Research' },
  { href: '/about', label: 'About' },
  { href: '/media', label: 'In the Media', lines: ['In the', 'Media'] },
  { href: '/student-resources', label: 'Student Resources', lines: ['Student', 'Resources'] },
];

export const projects = [
  {
    slug: 'tart-hat-creek',
    tab: 'TART Installation',
    title: 'Installing TART at Hat Creek Radio Observatory',
    kicker: 'Transient Array Radio Telescope',
    role: 'Site lead',
    years: '2026',
    status: 'Underway',
    featured: true,
    summary:
      'I am leading the deployment of a Transient Array Radio Telescope (TART) at the Hat Creek Radio Observatory. TART is an open-source, 24-antenna all-sky radio interferometer designed to monitor the sky for short-lived radio transients and serve as a testbed for new interferometric imaging methods—located on the same observatory site as the Allen Telescope Array.',
    linksAfterIntro: true,
    links: [
      {
        label: 'Explore the TART project →',
        bold: true,
        href: 'https://tart.elec.ac.nz/',
      },
    ],
    sections: [
      {
        heading: 'Building the array',
        paragraphs: [
          "During the first week of construction, I led a team of two research engineers and a scientist to assemble the telescope's spiral antenna structure, completing the build of the antenna arms. Alongside the technical assembly, I helped plan the paint design and sourced supplies for a community outreach event in which local participants painted sections of the array.",
        ],
        pairLead: true,
        images: [
          {
            // Original: "TART at ATA pics/IMG_9304.HEIC"
            src: '/images/tart-hat-creek/img-9304.jpg',
            alt: 'Two people in respirators and gloves work on curved wooden antenna pieces clamped to a table under a wooden shelter, with dry grass and mountains beyond.',
            caption: 'Assembling TART antenna arms at Hat Creek, July 2026.',
            width: 1500,
            height: 2000,
          },
          {
            // Original: "TART at ATA pics/PXL_20260701_215647844.jpg"
            src: '/images/tart-hat-creek/assembly.jpg',
            alt: 'A person in a respirator and purple gloves uses a mallet on curved wooden antenna pieces clamped to an outdoor table.',
            caption: 'Assembling parts of the TART spiral antenna structure at Hat Creek, July 2026. Photo: Jay Frothingham.',
            width: 2000,
            height: 1500,
          },
          {
            // Original: "TART at ATA pics/PXL_20260701_185931076.jpg"
            src: '/images/tart-hat-creek/assembly-team.jpg',
            alt: 'Four people in respirators and gloves stand around a long table of curved wooden antenna pieces under a wooden shelter, with dry grass and mountains beyond.',
            caption: 'The assembly team with TART antenna parts at Hat Creek, July 2026. Photo: Jay Frothingham.',
            width: 2000,
            height: 1500,
          },
          {
            // Original: "TART at ATA pics/PXL_20260718_223608199.jpg"
            src: '/images/tart-hat-creek/painted-arms.jpg',
            alt: 'Four white curved antenna arms joined at the center lie on a plastic sheet on the grass. The arms are covered with colorful handprints.',
            caption: 'TART antenna arms painted with handprints at Hat Creek, July 2026. Photo: Jay Frothingham.',
            width: 2000,
            height: 1500,
          },
        ],
      },
      {
        heading: 'Testing the electronics and designing the enclosure',
        paragraphs: [
          'To ensure clean observations at the observatory, I tested the TART electronics for radio-frequency interference (RFI) inside Hat Creek’s dedicated RFI test room. I am currently designing the custom electronics enclosure in `Autodesk Inventor` to house the receiver electronics, media converter, and power connections while suppressing self-generated interference from the internal hardware. I also handle hardware integration and procurement, including sourcing structural steel pipe and plates for the antenna stands.',
        ],
        imageAside: true,
        aside: {
          heading: 'What’s next at Hat Creek',
          paragraphs: [
            'Once the remaining electronics arrive, I will lead the next deployment phase: preparing the site pad, anchoring the structure, and cabling the antennas so we can begin system commissioning and capture first light at Hat Creek. Looking further ahead, the TART team is prototyping raw antenna-data streaming for software-defined signal processing—a capability we plan to test on the 24-antenna Hat Creek array.',
          ],
        },
        images: [
          {
            // Original: "TART at ATA pics/IMG_9333.HEIC"
            src: '/images/tart-hat-creek/cart.jpg',
            alt: 'An open electronics box with purple lights sits on a cart in a wood-paneled room, with cables running to a device on a tripod.',
            caption: 'Testing TART electronics for radio-frequency interference at Hat Creek, July 2026.',
            width: 1500,
            height: 2000,
          },
        ],
      },
    ],
  },
  {
    slug: 'tart-madagascar',
    tab: 'TART installation at the University of Antananarivo, Madagascar',
    title: 'TART installation at the University of Antananarivo, Madagascar',
    kicker: 'Transient Array Radio Telescope',
    role: 'Workshop participant',
    years: 'June 2026',
    featured: false,
    summary:
      'In June 2026, I traveled to the University of Antananarivo in Madagascar to take part in a hands-on Transient Array Radio Telescope (TART) installation workshop. Working alongside local faculty, students, and international collaborators, I helped assemble the antenna structure, integrate the receiver electronics, and bring the 24-element interferometer online—gaining end-to-end field deployment experience directly applicable to the TART installation I am leading at the Hat Creek Radio Observatory. The photos below highlight the build and commissioning process.',
    imageAfterDescription: true,
    images: [
          {
            // Original: "TART Madagascar Install pics/IMG_8861.HEIC"
            src: '/images/tart-madagascar/rooftop.jpg',
            alt: 'A small radio array of curved red, white, green, and black elements on a concrete rooftop above a dense city.',
            caption: "Completion of Madagascar's TART build, June 2026.",
            width: 1500,
            height: 2000,
          },
          {
            // Original: "TART Madagascar Install pics/IMG_8756 2.HEIC"
            src: '/images/tart-madagascar/img-8756.jpg',
            alt: 'People gather around a painted TART on a concrete rooftop. The arms are red, green, black, and white, and a city of low buildings is behind them.',
            caption: 'Workshop participants around a TART on a rooftop in Antananarivo, June 2026.',
            width: 1500,
            height: 2000,
          },
          {
            // Original: "TART Madagascar Install pics/IMG_8591 2.HEIC"
            src: '/images/tart-madagascar/img-8591.jpg',
            alt: 'A crowd of students stands around a white antenna structure beside a brick building with an outdoor stair.',
            caption: 'Workshop students wiring up the TART antennas, June 2026.',
            width: 1500,
            height: 2000,
          },
          {
            // Original: "TART Madagascar Install pics/IMG_8536 2.HEIC"
            src: '/images/tart-madagascar/img-8536.jpg',
            alt: 'Students lean over a long curved white antenna arm outdoors, fitting small parts along it, with trees and a stone wall behind them.',
            caption: 'Fitting parts along a TART antenna arm in Antananarivo, June 2026.',
            width: 1500,
            height: 2000,
          },
          {
            // Original: "TART Madagascar Install pics/IMG_8455.HEIC"
            src: '/images/tart-madagascar/img-8455.jpg',
            alt: 'A close view of green circuit boards and gold connectors inside a gray enclosure, with more connectors in bubble wrap beside it.',
            caption: 'TART receiver electronics during the Antananarivo workshop, June 2026.',
            width: 1500,
            height: 2000,
          },
          {
            // Original: "TART Madagascar Install pics/IMG_8541 2.HEIC"
            src: '/images/tart-madagascar/img-8541.jpg',
            alt: 'A large group poses in front of a brick building, holding several white curved antenna arms.',
            caption: 'Workshop participants with TART antenna arms in Antananarivo, June 2026.',
            width: 1500,
            height: 2000,
          },
          {
            // Original: "TART Madagascar Install pics/IMG_8572.HEIC"
            src: '/images/tart-madagascar/img-8572.jpg',
            alt: 'From above, a group stands around white curved antenna arms laid out on a paved courtyard, with hedges and a stone wall around them.',
            caption: 'Laying out TART antenna arms during the Antananarivo workshop, June 2026.',
            width: 2000,
            height: 1500,
          },
          {
            // Original: "TART Madagascar Install pics/IMG_8715.jpg"
            src: '/images/tart-madagascar/img-8715.jpg',
            alt: 'People stand around a painted TART on a rooftop above a dense city. One red arm reads MADAGASCAR, and the other arms are green, black, and white.',
            caption: 'Workshop students assembling TART, June 2026.',
            width: 1500,
            height: 2000,
          },
    ],
  },
  {
    slug: 'ata-imaging',
    tab: 'GPU Imaging',
    title: 'GPU imaging and dedispersion search for the Allen Telescope Array',
    kicker: 'Allen Telescope Array',
    role: 'Lead',
    years: '2025-Present',
    status: '2025-Present',
    featured: true,
    summary:
      'I’m building a GPU pipeline that turns Allen Telescope Array (ATA) data into a time series of sky images. This lets me search for signals from pulsars, other fast radio transients, and potential technosignatures, and see where each candidate appears on the sky.',
    videoFirst: true,
    video: {
      // Original: LoA_0002_finer.mp4 (960×960, 10 minutes, no audio).
      // Web copy is a smaller H.264 file and starts 2.5 minutes in. The original is not published.
      src: '/images/ata/loa-0002.mp4',
      poster: '/images/ata/loa-0002-poster.jpg',
      width: 960,
      height: 960,
      caption:
        'Recorded radio images of the same field over time. The cyan circle marks the position of PSR B0329+54.',
    },
    links: [],
    images: [
      {
        // Original asset: https://arxiv.org/html/2610.06410v1/figures/j0332.png
        // Same 960×960 image embedded in the preprint PDF. CC BY 4.0.
        src: '/images/ata/b0329-dirty.png',
        alt: 'A false-color radio image of the sky. A cyan circle marks the known pulsar B0329+54. The axes are labeled in right ascension and declination.',
        caption:
          'The known pulsar B0329+54, circled in cyan, in a single 98-millisecond radio image from the Allen Telescope Array.',
        source: {
          label: 'Perez et al., Figure 1',
          href: 'https://arxiv.org/abs/2610.06410',
        },
        license: {
          label: 'CC BY 4.0',
          href: 'https://creativecommons.org/licenses/by/4.0/',
        },
        width: 960,
        height: 960,
      },
      {
        // Original asset: https://arxiv.org/html/2610.06410v1/figures/dm150_disp123_dim_step4a_scan_structure.png
        // CC BY 4.0.
        src: '/images/ata/injected-search.png',
        alt: 'Two color maps from a blind search. The top map shows signal-to-noise across the image, with a circled bright spot. The bottom map shows the best-fit dispersion measure, with the same spot circled. The axes are labeled in pixels.',
        caption:
          'A blind search of the injected signal. The top panel is the peak signal-to-noise in each pixel. The bottom panel is the dispersion measure that fit best. The circle marks where the simulated pulses were added.',
        source: {
          label: 'Perez et al., Figure 4',
          href: 'https://arxiv.org/abs/2610.06410',
        },
        license: {
          label: 'CC BY 4.0',
          href: 'https://creativecommons.org/licenses/by/4.0/',
        },
        width: 2265,
        height: 3634,
      },
      {
        // Original: "Radio telescope pics/IMG_2491.HEIC" (November 24, 2025).
        // Cropped to 16:9 from the portrait frame. array.jpg (IMG_3910, July 2019) is unused.
        src: '/images/ata/array-2025.jpg',
        alt: 'A row of Allen Telescope Array dishes at Hat Creek, with fog in the valley and mountains under a blue sky. One dish stands close at the left, and a small building is at the right.',
        caption: 'The Allen Telescope Array at Hat Creek Radio Observatory, November 2025.',
        center: true,
        width: 2000,
        height: 1125,
      },
    ],
    cyberether: {
      // Original: Cyberether_B0329_imaging_flowgraph.mov (2662×1480, 5 seconds, no audio).
      // Web copy is H.264. The original is not published.
      src: '/images/ata/cyberether-b0329.mp4',
      poster: '/images/ata/cyberether-b0329-poster.jpg',
      width: 1920,
      height: 1068,
      caption:
        'CyberEther processing recorded Allen Telescope Array observations of PSR B0329+54. The panels show the initial interferometric image, the image after background subtraction and masking, and a preview at a selected trial dispersion measure.',
    },
  },
  {
    slug: 'galactic-center-pulsars',
    tab: 'Galactic Center Pulsars',
    title: 'Searching for pulsars in the Galactic Center',
    kicker: 'Green Bank Telescope · Very Large Array',
    role: 'Lead author',
    years: '2021–2026',
    status: 'Published',
    featured: true,
    summary: [
      "A pulsar orbiting Sagittarius A*, the supermassive black hole at the center of the Milky Way, would serve as an extraordinarily precise clock for testing gravity in the strong-field regime. Finding one, however, is notoriously difficult: turbulent ionized gas along the line of sight scatters and smears out radio pulses, while rapid orbital motion shifts the pulsar’s apparent spin period during an observation.",
      "I led a Green Bank Telescope (GBT) search that uncovered an intriguing 8.19-millisecond pulsar candidate. Because we have not redetected the signal in subsequent observations, it remains unconfirmed—though the survey establishes stringent limits on how faint a pulsar we could detect in the weak-scattering regime.",
    ],
    sections: [
      {
        heading: 'Where and how I searched',
        paragraphs: [
          {"before": "I led the observing strategy for Breakthrough Listen’s Galactic Center survey across Green Bank and Parkes—selecting observing cadences, building target catalogs, and writing Python scripts to generate telescope pointings. While designed primarily to search for technosignatures, these observations also enabled a deep search for Galactic Center pulsars. (I describe the broader survey design and narrowband technosignature search in ", "link": {"href": "/projects#galactic-center-seti", "label": "Technosignature search toward the Galactic Center"}, "after": ".)"},
          "For the pulsar search, I conducted X-band (8–12 GHz) observations with the Green Bank Telescope and led the analysis of 20.5 hours of data—9.5 hours covering the wider central region and 11 hours focused on the innermost 1.4 arcminutes. Using PRESTO, I ran blind Fourier-domain acceleration and jerk searches—accounting for both constant and linearly changing line-of-sight acceleration—to maintain sensitivity to pulsars in tight, rapidly accelerating orbits. On Columbia’s high-performance computing cluster, I used Slurm to process 50 dedispersed time series in parallel.",
        ],
        rowIntro: [
          "The plots below illustrate which binary orbits these searches can recover for a 10-millisecond pulsar across three companion masses: Sagittarius A*, a 9-solar-mass black hole, and a 0.1-solar-mass star. Each curve marks the shortest orbital period that stays within our search’s acceleration and jerk bounds throughout the entire orbit:",
          {"items": ["Solid vs. dashed curves: Solid curves assume constant acceleration, whereas dashed curves allow the acceleration to vary during the scan (jerk searches), unlocking sensitivity to tighter orbits.", "Color & shading: Black curves represent a one-hour integration and blue curves represent two hours, while the shaded band indicates the minimum orbital period set by the scan duration itself."]},
          "Orbits above a given curve are recoverable regardless of orbital phase, while even tighter orbits remain detectable if an observation happens to catch the pulsar at a favorable phase.",
        ],
        stackFigures: true,
        images: [
          {
            // Original: https://arxiv.org/html/2602.08922v1/X_pointings_ApJ.png
            // Figure 1 of arXiv:2602.08922, CC BY 4.0.
            // Background mosaic: Heywood et al. 2022, ApJ 925:165, DOI 10.3847/1538-4357/ac449a.
            src: '/images/papers/gc-pointings.png',
            alt: 'A map of the Galactic Center. A MeerKAT radio image runs from purple at the edges to yellow at the center. Black circles mark Green Bank Telescope pointings, and the central circle is labeled A00. The axes are galactic longitude and latitude in arcminutes.',
            caption:
              'Green Bank Telescope pointings overlaid on a MeerKAT radio image of the Galactic Center. The survey spent the most time on the central pointing.',
            source: {
              label: 'Perez et al., arXiv:2602.08922, Fig. 1',
              href: 'https://arxiv.org/abs/2602.08922',
            },
            credit: {
              label: 'MeerKAT image: Heywood et al. 2022',
              href: 'https://doi.org/10.3847/1538-4357/ac449a',
            },
            license: {
              label: 'CC BY 4.0',
              href: 'https://creativecommons.org/licenses/by/4.0/',
            },
            width: 1552,
            height: 1459,
          },
        ],
        rowImages: [
          {
            // Original: https://arxiv.org/html/2602.08922v1/z_contours_10ms_finegrid_SgrA_ApJ_8harms.svg
            // Figure 3a of arXiv:2602.08922, CC BY 4.0.
            src: '/images/papers/gc-orbit-sgra.png',
            alt: 'Plot of orbital period versus eccentricity for a 10-millisecond pulsar orbiting Sagittarius A*. Solid curves labeled z=200 are a constant acceleration. Dashed curves labeled w=600 allow the acceleration to change. Black is a 1-hour integration and blue is a 2-hour integration. A shaded band marks the shortest periods set by the length of the observation.',
            caption:
              'A 10-millisecond pulsar orbiting Sagittarius A*. Each curve is the shortest orbital period the search covers at every orbital phase.',
            source: {
              label: 'Perez et al., arXiv:2602.08922, Fig. 3a',
              href: 'https://arxiv.org/abs/2602.08922',
            },
            license: {
              label: 'CC BY 4.0',
              href: 'https://creativecommons.org/licenses/by/4.0/',
            },
            width: 1362,
            height: 1122,
          },
          {
            // Original: https://arxiv.org/html/2602.08922v1/z_contours_10ms_finegrid_9BH_ApJ_8harms.svg
            // Figure 3b of arXiv:2602.08922, CC BY 4.0.
            src: '/images/papers/gc-orbit-9bh.png',
            alt: 'The same orbital-period plot for a 10-millisecond pulsar orbiting a 9-solar-mass black hole. Solid z=200 curves and dashed w=600 curves are shown for 1-hour and 2-hour integrations, with a shaded band at the shortest periods.',
            caption: 'The same limits for a 9-solar-mass black hole companion.',
            source: {
              label: 'Perez et al., arXiv:2602.08922, Fig. 3b',
              href: 'https://arxiv.org/abs/2602.08922',
            },
            license: {
              label: 'CC BY 4.0',
              href: 'https://creativecommons.org/licenses/by/4.0/',
            },
            width: 1362,
            height: 1122,
          },
          {
            // Original: https://arxiv.org/html/2602.08922v1/z_contours_10ms_finegrid_01M_ApJ_8harms.svg
            // Figure 3c of arXiv:2602.08922, CC BY 4.0.
            src: '/images/papers/gc-orbit-01m.png',
            alt: 'The same orbital-period plot for a 10-millisecond pulsar orbiting a 0.1-solar-mass companion. Solid z=200 curves and dashed w=600 curves are shown for 1-hour and 2-hour integrations, with a shaded band at the shortest periods.',
            caption: 'The same limits for a 0.1-solar-mass companion.',
            source: {
              label: 'Perez et al., arXiv:2602.08922, Fig. 3c',
              href: 'https://arxiv.org/abs/2602.08922',
            },
            license: {
              label: 'CC BY 4.0',
              href: 'https://creativecommons.org/licenses/by/4.0/',
            },
            width: 1362,
            height: 1122,
          },
        ],
      },
      {
        heading: 'An intriguing candidate',
        paragraphs: [
          "Out of 5,282 candidates, one stood out: an 8.19-millisecond signal that persisted across both time and frequency during a one-hour scan at a dispersion measure (DM) of 2,775 pc cm⁻³—consistent with the large column of ionized material toward the Galactic Center.",
          "Our team evaluated whether the signal remained coherent across the scan, behaved as expected across trial dispersion measures, and how often random noise could pass the same checks (using a randomization test developed by my advisor). Because those statistical tests yielded mixed results and the signal has not reappeared in follow-up observations, the candidate remains unconfirmed.",
          "To explore what kind of system could produce the signal if it is astrophysical, I calculated the range of orbital periods and projected semi-major axes consistent with the candidate’s tentative line-of-sight acceleration under three companion scenarios: Sagittarius A*, a stellar-mass black hole, and a low-mass star.",
          "The plots below map out those allowed orbital configurations. In each panel, the solid curve denotes the widest separation permitted by Kepler’s third law for that companion, while the dashed curves show the tighter separations consistent with the measured acceleration at eccentricities of 0, 0.8, and 0.95 (with the shaded region marking the allowed parameter space):",
          {"items": ["Sagittarius A*: Circular orbits are restricted to periods shorter than 1.77 years.", "9-solar-mass black hole: Circular orbits must have periods under 22 days.", "0.1-solar-mass star: Circular orbits are limited to periods under 1.6 days (with its allowed parameter space nested inside the 9-solar-mass region)."]},
          "More eccentric orbits can extend to longer periods in all three scenarios.",
        ],
        pairFigures: true,
        images: [
          {
            // Original: https://arxiv.org/html/2602.08922v1/Pb_vs_apsini_eccentricity_SMBH_ApJ.jpg
            // Figure 13a of arXiv:2602.08922, CC BY 4.0.
            src: '/images/papers/gc-period-sgra.jpg',
            alt: 'Allowed orbital period and projected separation for the candidate if it orbits Sagittarius A*. A solid line is the widest separation Kepler’s third law allows. Dashed lines are closer limits at eccentricities 0, 0.8, and 0.95. Shading between them is the allowed region. Period is in years.',
            caption:
              'Orbits around Sagittarius A* that could produce the candidate’s acceleration. The shading is the allowed range of period and projected separation.',
            source: {
              label: 'Perez et al., arXiv:2602.08922, Fig. 13a',
              href: 'https://arxiv.org/abs/2602.08922',
            },
            license: {
              label: 'CC BY 4.0',
              href: 'https://creativecommons.org/licenses/by/4.0/',
            },
            width: 576,
            height: 432,
          },
          {
            // Original: https://arxiv.org/html/2602.08922v1/Pb_vs_apsini_eccentricity_9MBH_ApJ.jpg
            // Figure 13b of arXiv:2602.08922, CC BY 4.0.
            src: '/images/papers/gc-period-companion.jpg',
            alt: 'Allowed orbital period and projected separation for the candidate if it orbits a stellar-mass companion. Solid lines are the widest separations for a 9-solar-mass black hole and a 0.1-solar-mass companion. Dashed lines mark eccentricities 0, 0.8, and 0.95. The cross-hatched 0.1-solar-mass region sits inside the 9-solar-mass region. Period is in days.',
            caption:
              'The same limits for a 9-solar-mass black hole and, nested inside it, a 0.1-solar-mass companion.',
            source: {
              label: 'Perez et al., arXiv:2602.08922, Fig. 13b',
              href: 'https://arxiv.org/abs/2602.08922',
            },
            license: {
              label: 'CC BY 4.0',
              href: 'https://creativecommons.org/licenses/by/4.0/',
            },
            width: 576,
            height: 432,
          },
        ],
      },
      {
        heading: 'How faint a pulsar could we detect?',
        paragraphs: [
          "Even without a confirmed discovery, the survey provides benchmark sensitivity limits for the Galactic Center. Assuming weak scattering, we reached estimated radio luminosity limits of 0.14 mJy kpc² for canonical (slower) pulsars and 0.26 mJy kpc² for millisecond pulsars—deep enough to detect the brighter end of the expected Galactic Center pulsar population, though stronger scattering or extreme orbital motion would reduce sensitivity.",
        ],
        stackFigures: true,
        images: [
          {
            // Original: https://arxiv.org/html/2602.08922v1/Xband_updated_sensitivity_ApJ.svg
            // Figure 12 of arXiv:2602.08922, CC BY 4.0.
            src: '/images/papers/gc-sensitivity.png',
            alt: 'Two panels of survey sensitivity at 10 GHz. The left panel is millisecond pulsars and the right panel is slower pulsars. Black points are known pulsars. Dashed curves show how faint a pulsar the 5-minute, 1-hour, and 2-hour Green Bank observations could detect. A red diamond marks the candidate near 8 milliseconds, and an orange star marks the Galactic Center magnetar.',
            caption:
              'Estimated sensitivity at 10 GHz for millisecond pulsars (left) and slower pulsars (right). A source above a curve would be bright enough to detect under the weak-scattering assumption used for that curve. The red diamond marks the unconfirmed candidate, and the orange star marks the Galactic Center magnetar SGR J1745−2900.',
            source: {
              label: 'Perez et al., arXiv:2602.08922, Fig. 12',
              href: 'https://arxiv.org/abs/2602.08922',
            },
            license: {
              label: 'CC BY 4.0',
              href: 'https://creativecommons.org/licenses/by/4.0/',
            },
            width: 1784,
            height: 1327,
          },
        ],
      },
    ],
    followup: {
      heading: 'Follow-up with Green Bank and the VLA',
      aside: true,
      person: {
        src: '/images/portrait/yichen-liu.jpg',
        name: 'Yichen Liu',
        note: 'Berkeley summer intern, 2026',
        contribution: 'Leads the PRESTO searches for pulsars in the VLA data.',
      },
      paragraphs: [
        "I am the principal investigator on two follow-up observing programs: 13 hours with Green Bank’s upgraded X-band receiver and 8.4 hours with the Very Large Array (VLA). The VLA campaign provides an independent dataset to search for pulsars in the Galactic Center using interferometric imaging and beamforming techniques.",
      ],
      images: [
        {
          // Original: "Radio telescope pics/IMG_0036.heic" (May 2024)
          src: '/images/vla/antenna.jpg',
          alt: 'A white Very Large Array antenna beside a boardwalk in the desert, with mountains on the horizon.',
          caption: 'A Very Large Array antenna in New Mexico, photographed in May 2024.',
          width: 1500,
          height: 2000,
        },
      ],
    },
    notesLabel: 'Paper',
    details: [
      'Perez, Gajjar, Bogdanov, Halpern, and collaborators, The Astrophysical Journal, 998:147 (2026).',
    ],
    links: [
      {
        label: 'Read the ApJ paper',
        href: 'https://doi.org/10.3847/1538-4357/ae336c',
      },
      {
        label: 'arXiv:2602.08922',
        href: 'https://arxiv.org/abs/2602.08922',
      },
      {
        label: 'In the Media',
        href: '/media#science',
      },
    ],
  },
  {
    slug: 'galactic-center-seti',
    tab: 'Galactic Center Narrowband Searches',
    title: 'Technosignature search toward the Galactic Center',
    kicker: 'Green Bank Telescope · Parkes Telescope · Sardinia Radio Telescope',
    role: 'Second author',
    years: '2019–2021',
    status: 'Published',
    featured: false,
    summary:
      'I began this project in summer 2019 as a Research Experiences for Undergraduates (REU) intern at the Berkeley SETI Research Center with Breakthrough Listen, mentored by Vishal Gajjar. I led the design of the Galactic Center observing strategy for the Green Bank and Parkes telescopes and subsequently led the 1–8 GHz narrowband technosignature search reported in our first survey paper.',
    nodSchematic: true,
    sections: [
      {
        heading: 'Designing the survey',
        paragraphs: [
          'I constructed the target catalogs and wrote Python scripts to generate telescope pointings and automate observing sequences. To filter out local interference, we alternated between paired survey targets separated by at least one full telescope beamwidth. Each pointing simultaneously served as the on-source observation for its primary target and the off-source reference for its partner—allowing us to flag any signal appearing in both directions as probable terrestrial radio-frequency interference (RFI).',
          {
            before:
              'Overall, the survey was designed to span 0.7–93 GHz across Green Bank and Parkes, supporting searches for narrowband and broadband technosignatures, pulsars, and fast radio transients. While our first paper reported narrowband results across 1–8 GHz, the same observing campaign also provided the dataset for my ',
            link: {
              href: '/projects#galactic-center-pulsars',
              label: 'Galactic Center pulsar search',
            },
            after: '.',
          },
        ],
        movie: {
          // Frames are the paper’s GBT pointing maps, in frequency order.
          // Originals: https://arxiv.org/html/2104.14148v1/C_pointings_paper.svg
          // and X, Ku, K2, Ka, Q, and W_pointings_paper.svg. Figs. 3 and 4.
          alt: 'Seven Green Bank Telescope pointing maps of the Galactic Center, stepping from C band to W band. Circles show the pointings and A00 is marked at the center. The C-band map has large circles, with C01 and C07 filled green. Later maps use smaller circles, and from K band the axes cover a smaller region.',
          caption:
            'Green Bank Telescope pointings from C band to W band. Each circle is a pointing. A00 is the deep integration on the Galactic Center. On the C-band map, C01 and C07 are filled green because those are the pointings paired with A00. The beam gets smaller at higher frequencies. From K band upward the map covers a smaller patch, so the axes change. This paper reports the C-band observations. The higher-band maps are the survey design.',
          source: {
            label: 'Gajjar, Perez, et al. (2021), Figs. 3 and 4',
            href: 'https://doi.org/10.3847/1538-3881/abfd36',
          },
          frames: [
            { src: '/images/papers/gc-seti/c-band-trim.png', label: 'C band · 3.9–8 GHz', width: 1259, height: 1079 },
            { src: '/images/papers/gc-seti/x-band-trim.png', label: 'X band · 8–11.6 GHz', width: 1259, height: 1079 },
            { src: '/images/papers/gc-seti/ku-band-trim.png', label: 'Ku band · 12–15.4 GHz', width: 1259, height: 1079 },
            { src: '/images/papers/gc-seti/k-band-trim.png', label: 'K band · 18–27.5 GHz', width: 1259, height: 1079 },
            { src: '/images/papers/gc-seti/ka-band-trim.png', label: 'Ka band · 26–39.5 GHz', width: 1259, height: 1079 },
            { src: '/images/papers/gc-seti/q-band-trim.png', label: 'Q band · 38.2–49.8 GHz', width: 1259, height: 1079 },
            { src: '/images/papers/gc-seti/w-band-trim.png', label: 'W band · 67–93 GHz', width: 1259, height: 1079 },
          ],
        },
        pairMovie: true,
        images: [
          {
            // Original: https://arxiv.org/html/2104.14148v1/Parkes_pointings_paperplot.svg
            // Figure 2 of Gajjar, Perez et al. 2021.
            src: '/images/papers/gc-seti/parkes-pointings-trim.png',
            alt: 'Parkes pointing map. Galactic longitude runs from about −2 to 2 degrees and latitude from about −1 to 1 degree. Red circles fill the map. Two groups of green circles near zero longitude are labeled A1 through A7 and B1 through B7.',
            caption:
              'Parkes pointings for the Galactic bulge. Red circles are the beam at the middle of the Ultra-Wideband Low receiver. Green marks the pointings observed for this paper: A1–A7 on the Galactic Center and B1–B7 one beam away.',
            source: {
              label: 'Gajjar, Perez, et al. (2021), Fig. 2',
              href: 'https://doi.org/10.3847/1538-3881/abfd36',
            },
            width: 1459,
            height: 799,
          },
        ],
      },
      {
        heading: 'Searching for narrowband signals',
        paragraphs: [
          'Using `turboSETI`, I searched the Green Bank and Parkes datasets for narrowband signals exhibiting Doppler drift rates between −4 and +4 Hz/s. Automated cadence filters then checked whether each signal persisted across repeated on-source scans without appearing in the paired off-source pointings. The strictest filter retained 249 candidates for visual inspection.',
          'I examined the spectrograms of all 249 candidates to evaluate their behavior across frequency and time. Many signals that slipped past the automated pipeline turned out to be brief, intermittent blips within a single five-minute scan, and none survived the full vetting process.',
          'The spectrograms below highlight three representative candidates from that review:',
          {
            items: [
              {
                label: '4117 MHz (Green Bank, pointing C05):',
                text: 'This signal persisted across every scan of the C03–C05 target pair—including the off-source pointings—confirming it as local interference.',
              },
              {
                label: '1381 MHz (Parkes, pointing B2):',
                text: 'Drifting at −0.673 Hz/s, this signal appeared in all three on-source scans and vanished in the off-source scans, mimicking the exact cadence pattern of a true extraterrestrial signal. However, because it also appeared at the same frequency in other sky directions, we identified and rejected it as a transmission from a Navstar GPS satellite.',
              },
              {
                label: '6408 MHz (Green Bank, pointing C09):',
                text: 'This candidate appeared only as a brief blip during a single five-minute scan and failed to repeat in subsequent pointings, leading us to discard it.',
              },
            ],
          },
        ],
        figureTrio: true,
        images: [
          {
            // Original: https://arxiv.org/html/2104.14148v1/C05_satellite.png
            // Figure 7b of Gajjar, Perez et al. 2021.
            src: '/images/papers/gc-seti/c05-4117-trim.png',
            alt: 'turboSETI dynamic spectrum titled C05, with a drift rate of −0.019 Hz/s. Six scans alternate between Green Bank pointings C03 and C05. A bright narrow line runs through every scan, just to the right of the center frequency 4116.995450 MHz. A short bright spot also appears in the second scan. A red dashed line slopes slightly across the plot. Color shows normalized power.',
            caption:
              'Green Bank pointing C05, near 4117 MHz. The narrow line is in every scan of the C03–C05 pair, on-source and off-source, and the drift rate is −0.019 Hz/s. We classified it as interference.',
            source: {
              label: 'Gajjar, Perez, et al. (2021), Fig. 7b',
              href: 'https://doi.org/10.3847/1538-3881/abfd36',
            },
            width: 1209,
            height: 1269,
          },
          {
            // Original: https://arxiv.org/html/2104.14148v1/satellite_Navstar.png
            // Figure 7g of Gajjar, Perez et al. 2021.
            src: '/images/papers/gc-seti/navstar-1381-trim.png',
            alt: 'turboSETI dynamic spectrum titled B2 (359.79+0.75), with a drift rate of −0.673 Hz/s, centered at 1381.205760 MHz. Six Parkes scans alternate between pointings 359.79−0.05 and 359.79+0.75. Closely spaced narrowband signals appear in the three on-source scans labeled 359.79+0.75. A red dashed line marks the measured drift, offset from the signals. This is a transmission from the GPS satellite Navstar, not an extraterrestrial signal.',
            caption:
              'Parkes pointing B2, at 1381 MHz, a transmission frequency of the GPS satellite Navstar. The signals are in the three on-source scans, labeled 359.79+0.75, and not in the off-source scans. The drift rate is −0.673 Hz/s. The red dashed line is that drift, drawn slightly off the signal so the signal stays visible. The same signal appeared in other pointings, so we rejected it as satellite interference.',
            source: {
              label: 'Gajjar, Perez, et al. (2021), Fig. 7g',
              href: 'https://doi.org/10.3847/1538-3881/abfd36',
            },
            width: 1209,
            height: 1269,
          },
          {
            // Original: https://arxiv.org/html/2104.14148v1/C09_ex1.png
            // Figure 7i of Gajjar, Perez et al. 2021.
            src: '/images/papers/gc-seti/c09-6408-trim.png',
            alt: 'turboSETI dynamic spectrum titled C09, with a drift rate of −0.660 Hz/s, centered at 6408.017107 MHz. Six scans alternate between Green Bank pointings C11 and C09. A short bright blip appears only in the second scan, labeled C09. A red dashed line slopes across the plot. The signal does not repeat in the later C09 scans.',
            caption:
              'Green Bank pointing C09, near 6408 MHz. The detection is a short blip in one five-minute scan and does not appear in the later on-source scans, so we discarded it.',
            source: {
              label: 'Gajjar, Perez, et al. (2021), Fig. 7i',
              href: 'https://doi.org/10.3847/1538-3881/abfd36',
            },
            width: 1209,
            height: 1269,
          },
        ],
      },
      {
        heading: 'Continuing the search at Sardinia',
        paragraphs: [
          {
            before:
              'Building on this framework, I later designed the Galactic Center observing strategy and generated the telescope pointings for Breakthrough Listen’s ',
            link: {
              href: '/projects#srt-survey',
              label: 'high-frequency survey with the Sardinia Radio Telescope',
            },
            after: '.',
          },
        ],
      },
    ],
    notesLabel: 'Paper',
    details: [
      'Gajjar, Perez, et al. (2021). “The Breakthrough Listen Search for Intelligent Life Near the Galactic Center. I.” The Astronomical Journal, 162, 33.',
    ],
    links: [
      {
        label: 'Read the survey paper',
        href: 'https://doi.org/10.3847/1538-3881/abfd36',
      },
    ],
    images: [],
  },
  {
    slug: 'gbt-narrowband-continuation',
    tab: 'Continuation of narrowband searches at Green Bank',
    title: 'Continuation of narrowband searches at Green Bank',
    kicker: 'Green Bank Telescope',
    role: 'Research mentor',
    years: 'Summer 2023',
    featured: false,
    summary:
      'In summer 2023, I mentored Erika Rea, a master’s student at Sapienza University of Rome, on a narrowband technosignature search of Green Bank Telescope X-band (8–12 GHz) observations toward the Galactic Center. Initiated after our 2021 survey paper, this project extended our narrowband search to higher frequencies—using the same paired on- and off-source pointing strategy and turboSETI pipeline to vet candidates and filter out terrestrial interference.',
    summaryCode: 'turboSETI',
    people: [
      {
        // Circular portrait from Perez_Karen_BL_Intern_Talk_2025_copy.pptx, slide 29.
        src: '/images/interns/erika-rea.jpg',
        alt: 'Portrait of Erika Rea.',
        name: 'Erika Rea',
        note: 'Master’s student, Sapienza University of Rome, summer 2023',
      },
    ],
    links: [
      {
        label: 'Technosignature search toward the Galactic Center',
        href: '/projects#galactic-center-seti',
      },
    ],
  },
  {
    slug: 'redback-j0212',
    tab: 'Orbit and timing',
    title: 'Discovery of PSR J0212+5321',
    kicker: 'Green Bank Telescope',
    role: 'Lead author and principal investigator',
    roleHighlight: 'Lead author',
    years: '2022–2024',
    status: 'Published',
    featured: false,
    summary:
      'I led the Green Bank Telescope (GBT) campaign and data analysis that discovered PSR J0212+5321, a neutron star spinning once every 2.11 milliseconds. Prior optical observations had identified a star in a 20.9-hour orbit coincident with an unassociated Fermi gamma-ray source, suggesting its unseen companion could be a redback millisecond pulsar.',
    summaryItalic: 'Fermi',
    orbitSchematic: true,
    notesLabel: 'Paper and observing programs',
    details: [
      'Perez, Bogdanov, Halpern, and Gajjar, The Astrophysical Journal, 952:150 (2023). The gamma-ray source is now cataloged as 4FGL J0212.1+5321.',
      'Principal investigator, Green Bank Telescope: “J0212.1+5320: A Redback Binary MSP Candidate” (2022A, Rank A, 6.25 hours). Rank A is the highest scheduling priority.',
      'Principal investigator, Green Bank Telescope: “Establishing the Energetics of the Luminous Gamma-Ray Redback: PSR J0212+5321” (2024A, Rank A, 22.0 hours).',
      'Co-principal investigator on Fermi Guest Investigator proposals in Cycles 16 and 17, “Uncovering and Characterizing Fermi-Selected Redback Millisecond Pulsars.”',
    ],
    links: [
      {
        label: 'Read the ApJ paper',
        href: 'https://doi.org/10.3847/1538-4357/acdc23',
      },
    ],
    images: [
      {
        // Figure 1, cropped from the published ApJ PDF (CC BY).
        // PhD Prizes Apps/Perez_2023_ApJ_952_150.pdf, page 5.
        src: '/images/papers/j0212-detections.png',
        alt: 'Two radio observations of PSR J0212+5321. Each pulse profile has two sharp peaks, and a dark vertical band marks where the pulsar was detected.',
        caption:
          'The two radio detections of PSR J0212+5321. The top panels show the average pulse shape from each observation. The dark vertical bands below show when the pulses were detectable.',
        source: {
          label: 'Perez et al. 2023, Fig. 1',
          href: 'https://doi.org/10.3847/1538-4357/acdc23',
        },
        license: {
          label: 'CC BY 4.0',
          href: 'https://creativecommons.org/licenses/by/4.0/',
        },
        center: true,
        width: 1080,
        height: 1290,
      },
      {
        // Figure 2, cropped from the published ApJ PDF (CC BY).
        // PhD Prizes Apps/Perez_2023_ApJ_952_150.pdf, page 6.
        src: '/images/papers/j0212-subbands.png',
        alt: 'Two frequency plots of PSR J0212+5321. In Obs 03, dark vertical bands sit in the upper half of the band. In Obs 05, the dark signal is confined to a narrow strip near the top.',
        caption:
          'The same two detections shown across frequency. On April 19 (Obs 03), pulses were visible from roughly 1,500 to 1,800 MHz. On September 5 (Obs 05), the signal was strongest near 1,790–1,850 MHz.',
        source: {
          label: 'Perez et al. 2023, Fig. 2',
          href: 'https://doi.org/10.3847/1538-4357/acdc23',
        },
        license: {
          label: 'CC BY 4.0',
          href: 'https://creativecommons.org/licenses/by/4.0/',
        },
        center: true,
        width: 1224,
        height: 543,
      },
    ],
  },
  {
    slug: 'j0523',
    tab: 'Swift flares',
    title: 'X-ray and ultraviolet flares from 1FGL J0523.5−2529',
    kicker: 'Neil Gehrels Swift Observatory',
    role: 'Second author',
    years: '2020–2022',
    status: 'Published',
    featured: false,
    summary:
      'How does a candidate pulsar binary brighten across different wavelengths during a flare? We used Swift to study 1FGL J0523.5−2529, a gamma-ray source suspected of harboring a millisecond pulsar in a close orbit with a companion star. During the strongest flares, its X-ray brightness reached about 100 times the minimum level. Swift also caught the system brightening in visible and ultraviolet light.',
    sections: [
      {
        heading: 'Measuring the flares with Swift',
        paragraphs: [
          {
            parts: [
              'I analyzed simultaneous observations from ',
              { tag: 'em', text: 'Swift' },
              '’s X-Ray Telescope (XRT) and Ultraviolet/Optical Telescope (UVOT). For XRT, I extracted source and background counts, built background-subtracted light curves, and applied point-spread function corrections before fitting absorbed power-law models in ',
              { tag: 'code', text: 'XSPEC' },
              ' to measure the X-ray flux across flaring, intermediate, and quiescent states.',
            ],
          },
          'For UVOT, I measured the source brightness across all six filters using `uvotsource` and compared the optical and ultraviolet light curves against the X-ray flares. Between flares, the visible-light brightness varied smoothly with orbital phase as the tidally distorted companion star presented different sides toward Earth. By contrast, ultraviolet detections were sparse and showed no clear dependence on orbital phase, indicating that most of the UV emission originated from flares rather than the stellar photosphere.',
        ],
      },
      {
        heading: 'What the colors of a flare revealed',
        paragraphs: [
          {
            parts: [
              'Bright X-ray flares coincided with optical and ultraviolet brightening, with the fractional increase growing larger toward shorter wavelengths. Because the companion star still contributed substantially to the visible-light flux during flares, we estimated and subtracted the star’s quiescent brightness at the matching orbital phase for the bright flare of January 27, 2020. The isolated optical-to-UV flare spectrum followed a power law with a slope of ',
              { tag: 'i', text: 'f' },
              { tag: 'sub', text: 'ν' },
              ' ∝ ',
              { tag: 'i', text: 'ν' },
              { tag: 'sup', text: '−0.71 ± 0.09' },
              '—closely matching the spectral slope measured in X-rays (Γ ≈ 1.7, or α ≈ 0.7) and pointing toward a common, nonthermal emission origin across both bands.',
            ],
          },
        ],
      },
      {
        heading: 'Swift XRT spectral fits',
      },
    ],
    table: {
      title: 'Table 4. Swift XRT spectral fits for the flare, intermediate, and quiescent states.',
      note: 'The fluxes are unabsorbed 0.3–8 keV values, in units of 10⁻¹³ erg cm⁻² s⁻¹, averaged over the selected activity states. The second row of each state holds the absorbing column at the Galactic value, 1.48 × 10²⁰ cm⁻². Uncertainties are 90% confidence. The factor of about 100 in the opening describes the brief X-ray flare peak relative to the minimum level, not the ratio of these averages. Which observations fall in each state is listed in Table 3 of the paper.',
      source: {
        label: 'Halpern, Perez, and Bogdanov, Table 4',
        href: 'https://doi.org/10.3847/1538-4357/ac8161',
      },
      groups: [
        {
          state: 'Flare',
          exposure: '5579',
          rows: [
            { nh: ['6.85', '12.05', '6.87'], gamma: ['1.87', '0.38', '0.31'], fx: ['14.59', '0.32', '0.24'], chi: '2.54/7' },
            { nh: ['1.48'], gamma: ['1.70', '0.17', '0.16'], fx: ['13.70', '0.20', '0.19'], chi: '3.62/8' },
          ],
        },
        {
          state: 'Intermediate',
          exposure: '18015',
          rows: [
            { nh: ['2.24', '7.21', '2.22'], gamma: ['1.39', '0.23', '0.18'], fx: ['5.95', '0.71', '0.70'], chi: '21.47/14' },
            { nh: ['1.48'], gamma: ['1.37', '0.14', '0.14'], fx: ['5.93', '0.71', '0.69'], chi: '21.52/15' },
          ],
        },
        {
          state: 'Quiescent',
          exposure: '47031',
          rows: [
            { nh: ['3.94', '12.56', '3.94'], gamma: ['1.51', '0.37', '0.28'], fx: ['1.97', '0.32', '0.31'], chi: '11.25/10' },
            { nh: ['1.48'], gamma: ['1.44', '0.20', '0.20'], fx: ['1.95', '0.33', '0.30'], chi: '11.45/11' },
          ],
        },
      ],
    },
    notesLabel: 'Paper',
    details: [
      'Halpern, Perez, and Bogdanov (2022). “Luminous Optical and X-Ray Flaring of the Putative Redback Millisecond Pulsar 1FGL J0523.5−2529.” The Astrophysical Journal, 935, 151. Swift XRT and UVOT analyses appear in Sections 5 and 6, respectively.',
    ],
    links: [
      {
        label: 'Read the ApJ paper',
        href: 'https://doi.org/10.3847/1538-4357/ac8161',
      },
      {
        label: 'Read on arXiv',
        href: 'https://arxiv.org/abs/2207.08198',
      },
    ],
    images: [],
  },
  {
    slug: 'cco-timing',
    tab: 'Neutron Star Timing',
    title: 'Timing of central compact object pulsars',
    kicker: 'Chandra · XMM-Newton · NICER',
    role: 'Lead author',
    years: '2019–2023',
    status: 'Published in 2026',
    featured: false,
    imageAfterDescription: true,
    summary:
      'Central compact objects (CCOs) are young neutron stars located near the centers of supernova remnants, some of which emit X-ray pulses as hot spots on their surfaces rotate into view. Their unusually slow spin-down rates point to weak large-scale dipole magnetic fields—a property that makes localized surface hot spots difficult to explain unless stronger magnetic fields remain buried beneath the crust. To test this picture, I set out to determine whether these stars spin down as steadily as a simple dipole model predicts.',
    sections: [
      {
        heading: 'Tracking the pulses',
        paragraphs: [
          {
            parts: [
              'I led the timing analysis of the CCO pulsar 1E 1207.4−5209 using 23 years of X-ray observations from ',
              { tag: 'em', text: 'Chandra' },
              ', ',
              { tag: 'em', text: 'XMM-Newton' },
              ', and ',
              { tag: 'em', text: 'NICER' },
              '. Because the star rotates once every 0.424 seconds, the central challenge was tracking the exact number of rotations elapsed across multi-month or multi-year gaps between pointings.',
            ],
          },
          'Using X-ray photon arrival times to measure the pulse phase in each epoch, I built a phase-connected timing solution in `TEMPO`—first linking closely spaced epochs where the rotation count was unambiguous, then bootstrapping the fit across longer gaps. Once the rotation count was locked in, I could measure whether individual pulses arrived ahead of or behind the predictions of a steady spin-down model.',
        ],
      },
      {
        heading: 'What the timing revealed',
        paragraphs: [
          'A constant spin-down model left a pronounced, wave-like residual pattern in the pulse arrival times of 1E 1207.4−5209, with an amplitude of roughly 0.1 rotations (about 42 milliseconds). To explain these deviations, I tested models incorporating timing glitches (sudden spin-ups) and anti-glitches (sudden spin-downs), as well as red timing noise and a gradually evolving spin-down rate. While the data confirm clear departures from steady spin-down, distinguishing between discrete glitches and continuous timing noise—and identifying their underlying physical trigger—remains an open question.',
          'In the broader study, my collaborators also found departures from steady spin-down in the CCO pulsar PSR J0821−4300, whereas a multi-year gap in coverage for PSR J1852+0040 limited our sensitivity to subtle rotational changes.',
        ],
      },
    ],
    notesLabel: 'Paper',
    details: [
      'Perez, Gotthelf, and Halpern (2026). “Noisy Timing Behavior is a Feature of Central Compact Object Pulsars.” The Astrophysical Journal, 998, 77.',
    ],
    links: [
      {
        label: 'Read the ApJ paper',
        href: 'https://doi.org/10.3847/1538-4357/ae38b5',
      },
      {
        label: 'arXiv:2510.02233',
        href: 'https://arxiv.org/abs/2510.02233',
      },
      {
        label: 'CC BY 4.0',
        href: 'https://creativecommons.org/licenses/by/4.0/',
      },
    ],
    preview: {
      // Top panel of Figure 2, cropped from the paper SVG
      // https://arxiv.org/html/2510.02233v2/1e1207_2000_2023_quad_cubic.svg
      // The year numbers and the shared axis title sit on the full figure.
      src: '/images/papers/cco-residuals-top.png',
      alt: 'Top panel of the pulse timing for 1E 1207.4−5209. Under a steady spin-down model, the phase residuals form a wave-like pattern.',
      caption:
        'A steady spin-down model leaves a wave-like pattern in the pulse timing of 1E 1207.4−5209.',
      source: {
        label: 'Perez, Gotthelf, and Halpern, Fig. 2',
        href: 'https://arxiv.org/abs/2510.02233',
      },
      license: {
        label: 'CC BY 4.0',
        href: 'https://creativecommons.org/licenses/by/4.0/',
      },
      width: 1800,
      height: 713,
    },
    images: [
      {
        // Rendered from the original SVG at
        // https://arxiv.org/html/2510.02233v2/1e1207_2000_2023_quad_cubic.svg
        // arXiv:2510.02233v2, Figure 2. License CC BY 4.0.
        src: '/images/papers/cco-residuals.png',
        alt: 'Two panels of pulse timing for 1E 1207.4−5209. The points show how far the observed pulses arrived ahead of or behind the timing model, in fractions of a rotation. The top panel assumes a constant spin-down rate and shows a wave-like pattern. The bottom panel lets the spin-down rate change gradually.',
        caption:
          'The points show how far the observed pulses arrived ahead of or behind the timing model, measured in fractions of a rotation. The top panel assumes a constant spin-down rate and leaves a wave-like pattern. The bottom panel lets the spin-down rate change gradually.',
        source: {
          label: 'Perez, Gotthelf, and Halpern, Fig. 2',
          href: 'https://arxiv.org/abs/2510.02233',
        },
        license: {
          label: 'CC BY 4.0',
          href: 'https://creativecommons.org/licenses/by/4.0/',
        },
        wide: true,
        width: 1558,
        height: 1177,
      },
    ],
  },
  {
    slug: 'parkes-plane',
    tab: 'Technosignature Searches',
    title: 'Technosignature search of the Galactic Plane',
    kicker: 'Parkes Telescope · 21 cm multibeam',
    role: 'Lead author',
    years: '2020–2023',
    status: 'Manuscript in preparation',
    featured: false,
    summary:
      'I am the lead author on a Breakthrough Listen search for narrowband transmitters across the Galactic Plane using the Parkes 64 m telescope’s 21 cm multibeam receiver. The receiver’s 13-beam array provides built-in spatial filtering: signals spreading widely across the array are rejected as terrestrial radio-frequency interference (RFI), whereas signals confined to a single beam or adjacent beams are retained as potential sky candidates.',
    beamSchematic: true,
    sections: [
      {
        heading: 'Survey observations',
        paragraphs: [
          'Conducted between 2018 and 2020 using Parkes’ now-retired, cryogenically cooled 13-beam receiver, the survey covered Galactic longitudes from −174° to 60° and latitudes within ±6.5° of the plane—spanning roughly 2,700 square degrees, ~1,060 observing hours, and ~267 million stars across two sub-bands (1115.5–1361.5 MHz and 1361.5–1515.5 MHz).',
        ],
      },
      {
        heading: 'Multi-stage filtering and synthetic injection tests',
        paragraphs: [
          'Using `turboSETI`, I searched more than 12,300 five-minute scans for drifting narrowband signals, narrowing hundreds of millions of initial hits down to roughly one million candidates by comparing frequency and drift-rate alignment across all 13 beams. To validate this spatial filtering, I tested the pipeline with synthetic signals generated using `setigen` across 60 sky-like beam patterns and 100 interference-like patterns—rejecting 97% of simulated interference while recovering 100% of the sky-like signals.',
        ],
      },
      {
        heading: 'Deep learning classification and visual vetting',
        paragraphs: [
          'To prioritize the strongest candidates above a signal-to-noise ratio of 25, I co-mentored summer intern Sid Solaiyappan in developing a `ResNet50` convolutional neural network trained to distinguish `setigen`-injected narrowband signals from real background spectrograms (achieving 98.46% validation accuracy). Requiring a beam to both register a `turboSETI` hit and exceed an 80% model confidence score for containing a true narrowband signal narrowed the pool to 2,272 candidates. Every surviving candidate has been inspected visually, and the final vetting outcomes are currently being compiled in our manuscript in preparation.',
        ],
      },
    ],
    imageAfterDescription: true,
    stackFigures: true,
    details: [
      'Manuscript in preparation for The Astrophysical Journal: Perez, Solaiyappan, Gajjar, and Price.',
    ],
    people: [
      {
        // Circular portrait from Perez_Karen_BL_Intern_Talk_2025_copy.pptx, slide 35.
        src: '/images/interns/sid-solaiyappan.jpg',
        alt: 'Portrait of Sid Solaiyappan.',
        name: 'Sid Solaiyappan',
        note: 'Berkeley summer intern, 2023',
      },
    ],
    links: [],
    images: [
      {
        // Cropped from Galactic_Plane_Parkes_Project.pdf, draft Figure 3 (December 5, 2026).
        src: '/images/papers/gp-fig3.png',
        alt: 'Two sets of 13 radio spectrograms arranged in the Parkes multibeam footprint. In the left set, beams 2, 7, and 8 are marked and show a narrow drifting line. In the right set, a drifting line runs through many beams across the receiver.',
        caption:
          'Synthetic scans used to test the filters. In (a) a narrowband signal was injected into beams 2, 7, and 8. That sky-like pattern passed all three filters. In (b) the signal runs across the receiver, and that case failed filters 2 and 3.',
        wide: true,
        width: 1380,
        height: 529,
      },
      {
        // Cropped from Galactic_Plane_Parkes_Project.pdf, draft Figure 4 (December 5, 2026).
        src: '/images/papers/gp-fig4.png',
        alt: 'Three sets of 13 radio spectrograms from Galactic Plane pointings. Panel (a) shows a signal repeating across frequency in beams 1 and 6. Panel (b) shows a short signal in beams 7 and 8. Panel (c) shows a drifting line in beam 10, with beam 4 also marked.',
        caption:
          'Three candidates that passed the third filter. (a) repeats across frequency, so it was rejected as interference. (b) is present for only part of the five-minute scan, so it was rejected too. (c) was marked in a beam that does not show the signal, which is why the remaining candidates are inspected by eye.',
        wide: true,
        width: 1380,
        height: 1104,
      },
    ],
  },
  {
    slug: 'srt-survey',
    tab: 'Sardinia Radio Telescope High-Frequency Survey',
    title: 'High-frequency survey with the Sardinia Radio Telescope',
    kicker: 'Sardinia Radio Telescope',
    role: 'Led the Galactic Center analysis',
    years: '2022–2025',
    status: 'Published',
    featured: false,
    summary:
      'I led the observing design and analyzed all Galactic Center data for the first high-frequency technosignature survey with the Sardinia Radio Telescope (SRT). The search targeted narrowband signals at 6.5 GHz and 18 GHz—pushing into higher frequencies that are less crowded by terrestrial interference—and found no convincing astrophysical or extraterrestrial signals.',
    sections: [
      {
        heading: 'Survey design and candidate vetting',
        paragraphs: [
          'The Galactic Center campaign spanned two high-frequency bands:',
          {
            items: [
              {
                label: '6.5 GHz (5.7–7.7 GHz):',
                text: '29 hours across 19 pointings covering a ~9-arcminute field containing roughly one million stars.',
              },
              {
                label: '18 GHz:',
                text: '8 hours across 37 pointings covering a ~5-arcminute field containing roughly 250,000 stars.',
              },
            ],
          },
          'Using `turboSETI`, I searched the scans for drifting narrowband signals and applied spatial cadence filters requiring a candidate to appear in a single target pointing without showing up in neighboring pointings—effectively rejecting local interference across the sky. I visually inspected all surviving candidates in spectrograms, and none held up as a genuine sky signal.',
        ],
      },
      {
        heading: 'Sensitivity and impact',
        paragraphs: [
          'At the distance of the Galactic Center, our observations were sensitive to transmitters with an equivalent isotropic radiated power (EIRP) down to roughly 1.4 × 10²⁰ W at 6.5 GHz and 8 × 10¹⁹ W at 18 GHz. Beyond marking the first technosignature survey conducted with the Sardinia Radio Telescope—and one of the earliest searches in these frequency regimes—the 18 GHz campaign surveyed the largest number of stars ever searched for technosignatures at such a high frequency.',
          {
            parts: [
              'Alongside the Galactic Center fields, our Breakthrough Listen interns in Sardinia, Italy, analyzed nearby ',
              { tag: 'em', text: 'TESS' },
              ' exoplanet host targets—42 stars over 21 hours at 6.5 GHz and 30 stars over 15 hours at 18 GHz (72 total target observations, with 15 stars observed at both frequencies)—while I advised them on the observations and data analysis. Extending out to 272 parsecs, this nearby stellar sample reached sensitivity limits of roughly 3.7 × 10¹⁶ W at 6.5 GHz and 2 × 10¹⁶ W at 18 GHz, likewise finding no convincing technosignature signals.',
            ],
          },
        ],
      },
    ],
    peopleHeading: 'First Sardinia Radio Telescope cohort, 2022',
    people: [
      {
        // Portraits from Perez_Karen_BL_Intern_Talk_2025_copy.pptx, slide 33.
        src: '/images/interns/lorenzo-manunza.jpg',
        alt: 'Portrait of Lorenzo Manunza.',
        name: 'Lorenzo Manunza',
      },
      {
        src: '/images/interns/monica-mulas.jpg',
        alt: 'Portrait of Monica Mulas.',
        name: 'Monica Mulas',
      },
      {
        src: '/images/interns/alice-vendrame.jpg',
        alt: 'Portrait of Alice Vendrame.',
        name: 'Alice Vendrame',
      },
      {
        src: '/images/interns/luca-pizzuto.jpg',
        alt: 'Portrait of Luca Pizzuto.',
        name: 'Luca Pizzuto',
      },
    ],
    details: [
      'Published as Manunza, Vendrame, Pizzuto, Mulas, Perez, Gajjar, and collaborators, Acta Astronautica, 233:155 (2025).',
    ],
    links: [
      {
        label: 'Read the paper',
        href: 'https://doi.org/10.1016/j.actaastro.2025.04.007',
      },
    ],
    images: [],
  },
];

{
  const bySlug = Object.fromEntries(projects.map((project) => [project.slug, project]));
  const j0212 = bySlug['redback-j0212'];
  const [j0212Detections, j0212Subbands] = j0212.images;
  j0212.sections = [
    {
      heading: 'Choosing when to observe',
      paragraphs: [
        "Because material blown off the companion star frequently shrouds redback radio emission, I used the optical orbital ephemeris to target inferior conjunction—the orbital phase when the pulsar lies closest to Earth. I scheduled date-specific L-band observations at Green Bank using the Breakthrough Listen backend. Across five sessions over seven months, we detected pulsed radio emission in two sessions (lasting 12 and 42 minutes), directly confirming the system's pulsar counterpart.",
      ],
      images: [j0212Detections],
    },
    {
      heading: 'What two detections told us about the orbit',
      codeLinks: { PRESTO: 'https://github.com/scottransom/PRESTO' },
      paragraphs: [
        'Both stars orbit their shared center of mass with the same 20.9-hour period, though the more massive pulsar traces a tighter path than its companion. Because the pulsar’s motion changes its velocity along our line of sight, its apparent spin period drifted across each observation—allowing me to measure its line-of-sight acceleration. Combining these radio measurements with the optical ephemeris constrained the pulsar’s projected semi-major axis (the orbital size inferred from changing light-travel delays) and refined the binary mass ratio. I also used `PRESTO`’s `fitorb.py` to fit a binary orbital solution across both radio detections. Together, these radio constraints and the refined optical ephemeris substantially narrow the parameter space for future pulsar timing campaigns.',
      ],
    },
    {
      heading: 'Why the pulsar was hard to catch',
      paragraphs: [
        'Even when detected, the signal faded within individual scans—and vanished entirely in the other three sessions. Its spectral appearance also shifted dramatically between epochs: in April, the pulses spanned several hundred megahertz, whereas in September the emission was concentrated in a much narrower frequency band. Together, eclipses, interstellar scintillation, and variable ionized material stripped from the companion star likely explain this intermittent detectability.',
      ],
      schematic: 'j0212-eclipse',
      images: [j0212Subbands],
    },
  ];

  const ata = bySlug['ata-imaging'];
  const [b0329, injection, hatCreek] = ata.images;
  ata.sections = [
    {
      heading: 'Tests on recorded and injected data',
      intro: [
        "In a targeted search of recorded observations, I detected PSR B0329+54—a known pulsar with a period of 0.714 seconds and a dispersion measure (DM) of about 26.8 pc cm⁻³—via the pipeline's single-pulse trial-DM search, and subsequently confirmed its periodicity from the dedispersed image-pixel time series.",
        'In a separate test, the pipeline recovered a synthetic source injected at the phase center with a 10-second pulse period and a dispersion measure of 150 pc cm⁻³.',
      ],
      figureSwitch: {
        image: b0329,
        video: ata.video,
      },
      beside: injection,
      links: [
        {
          label: 'Read the preprint',
          href: 'https://arxiv.org/abs/2610.06410',
        },
      ],
    },
    {
      heading: 'CyberEther imaging demo',
      video: ata.cyberether,
      paragraphs: [
        {
          before: 'I integrated the pipeline into ',
          link: { label: 'CyberEther v2.0.0', href: 'https://cyberether.org/' },
          after: ' and ran it on an NVIDIA DGX Spark using PyTorch’s CUDA operations. The pipeline reads recorded UVH5 visibilities, flags radio-frequency interference via streaming Inter-Quartile Range Mitigation (IQRM), grids the weighted visibilities, and forms images using batched inverse FFTs. It then subtracts a background estimated from earlier frames, masks contaminated subbands, and uses a GPU ring buffer to align images across frequency for trial dispersion measures (DMs). This dedispersion step compensates for the frequency-dependent arrival delay of dispersed pulses, allowing the signal to sum coherently across the band rather than smearing out.',
        },
        {
          before: 'In both ',
          link: { label: 'CyberEther v2.0.0', href: 'https://cyberether.org/' },
          after: ' test runs, I replayed recorded data into the processing graph at the observations’ native 98.29 ms cadence, processing 378 cross-baselines and 192 frequency channels per integration into 16 subband images of 128 × 128 pixels.',
        },
      ],
    },
    {
      heading: 'About the Allen Telescope Array',
      paragraphs: [
        {
          before: 'The ',
          link: { label: 'Allen Telescope Array (ATA)', href: 'https://www.seti.org/projects/ata/' },
          after: ' is a radio interferometer operated by the SETI Institute at the Hat Creek Radio Observatory in Northern California. While the array consists of 42 six-meter dishes, 28 antennas participated in the observations used here. By combining signals from dishes spread across the site, the array acts as an imaging interferometer that pinpoints where radio emission originates on the sky.',
        },
      ],
      images: [hatCreek],
    },
    {
      heading: 'From recorded data to live observations',
      paragraphs: [
        'So far, I have validated the pipeline by replaying recorded observations. Next, I will connect it directly to the Allen Telescope Array’s live data stream to test real-time pulse recovery as data arrive—including higher-dispersion pulsars such as PSR J1935+1616—to exercise the pipeline’s dedispersion engine under live observing conditions.',
      ],
    },
  ];
}

export const publications = [
  {
    group: 'first',
    authors: 'Perez, K. I., Bright, J. S., Gajjar, V., and Cruz, L. F.',
    year: '2026',
    title:
      'Towards a GPU-Accelerated Real-Time Imaging Pipeline for SETI at the Allen Telescope Array',
    venue: 'arXiv:2610.06410',
    href: 'https://arxiv.org/abs/2610.06410',
  },
  {
    group: 'first',
    authors: 'Perez, K. I., Gajjar, V., Bogdanov, S., Halpern, J. P., et al.',
    year: '2026',
    title:
      'On the Deepest Search for Galactic Center Pulsars and an Examination of an Intriguing Millisecond Pulsar Candidate',
    venue: 'The Astrophysical Journal, 998:147',
    href: 'https://doi.org/10.3847/1538-4357/ae336c',
  },
  {
    group: 'first',
    authors: 'Perez, K. I., Gotthelf, E., and Halpern, J.',
    year: '2026',
    title: 'Noisy Timing Behavior is a Feature of Central Compact Object Pulsars',
    venue: 'The Astrophysical Journal, 998:77',
    href: 'https://doi.org/10.3847/1538-4357/ae38b5',
  },
  {
    group: 'first',
    authors: 'Perez, K. I., Bogdanov, S., Halpern, J., and Gajjar, V.',
    year: '2023',
    title: 'Green Bank Telescope Discovery of the Redback Binary Millisecond Pulsar PSR J0212+5321',
    venue: 'The Astrophysical Journal, 952:150',
    href: 'https://doi.org/10.3847/1538-4357/acdc23',
  },
  {
    group: 'first',
    authors: 'Perez, K. I., Solaiyappan, S., Gajjar, V., and Price, D.',
    year: 'In preparation',
    title:
      'Breakthrough Listen Search for Intelligent Life in the Galactic Plane with the Parkes Telescope 21-cm Multi-Beam Receiver',
    venue: 'To be submitted to The Astrophysical Journal',
    href: '',
  },
  {
    group: 'coauthor',
    authors: 'Joshi, P., Gajjar, V., et al., including Perez, K. I.',
    year: 'In press',
    title: 'High Frequency Wideband Study of FRB 20240114A with the Allen Telescope Array',
    venue: 'In press, 2026',
    href: '',
  },
  {
    group: 'coauthor',
    authors: 'Sheikh, S. Z., Lopez, V. G., et al., including Perez, K. I.',
    year: 'In press',
    title:
      'A Search for Radio Technosignatures from Interstellar Object 3I/Atlas with the Allen Telescope Array',
    venue: 'In press, 2026',
    href: '',
  },
  {
    group: 'coauthor',
    authors: 'Tremblay, C. D., et al., including Perez, K. I.',
    year: '2026',
    title:
      'A Narrowband Technosignature Search toward the Hycean Candidate K2-18 b Using the VLA and MeerKAT',
    venue: 'The Astronomical Journal, 171:210',
    href: 'https://doi.org/10.3847/1538-3881/ae448e',
  },
  {
    group: 'coauthor',
    authors: 'Manunza, L., Vendrame, A., Pizzuto, L., Mulas, M., Perez, K. I., Gajjar, V., et al.',
    year: '2025',
    title: 'The First High Frequency Technosignature Search Survey with the Sardinia Radio Telescope',
    venue: 'Acta Astronautica, 233:155',
    href: 'https://doi.org/10.1016/j.actaastro.2025.04.007',
    note: 'I led and analyzed the Galactic Center observations. I advised the four student authors, the first Sardinia Radio Telescope cohort, on their analysis of the TESS targets.',
  },
  {
    group: 'second',
    authors: 'Halpern, J., Perez, K. I., and Bogdanov, S.',
    year: '2022',
    title:
      'Luminous Optical and X-ray Flaring of the Putative Redback Millisecond Pulsar 1FGL J0523.5−2529',
    venue: 'The Astrophysical Journal, 935:151',
    href: 'https://doi.org/10.3847/1538-4357/ac8161',
    project: '/projects#j0523',
  },
  {
    group: 'coauthor',
    authors: 'Suresh, A., Cordes, J., Chatterjee, S., Gajjar, V., Perez, K. I., et al.',
    year: '2022',
    title: '4–8 GHz Fourier-domain Searches for Galactic Center Pulsars',
    venue: 'The Astrophysical Journal, 933:121',
    href: 'https://doi.org/10.3847/1538-4357/ac74c0',
  },
  {
    group: 'coauthor',
    authors: 'Gajjar, V., LeDuc, D., et al., including Perez, K. I.',
    year: '2022',
    title: 'Searching for Broadband Pulsed Beacons from 1883 Stars Using Neural Networks',
    venue: 'The Astrophysical Journal, 932:81',
    href: 'https://doi.org/10.3847/1538-4357/ac6dd5',
  },
  {
    group: 'coauthor',
    authors: 'Suresh, A., Cordes, J., Chatterjee, S., Gajjar, V., Perez, K. I., et al.',
    year: '2021',
    title: '4–8 GHz Spectrotemporal Emission from the Galactic Center Magnetar PSR J1745−2900',
    venue: 'The Astrophysical Journal, 921:101',
    href: 'https://doi.org/10.3847/1538-4357/ac1d45',
  },
  {
    group: 'coauthor',
    authors: 'Smith, S., Price, D. C., Sheikh, S. Z., et al., including Perez, K. I.',
    year: '2021',
    title:
      'A radio technosignature search towards Proxima Centauri resulting in a signal of interest',
    venue: 'Nature Astronomy, 5, 1148–1152',
    href: 'https://doi.org/10.1038/s41550-021-01479-w',
  },
  {
    group: 'coauthor',
    authors: 'Sheikh, S. Z., Smith, S., Price, D. C., et al., including Perez, K. I.',
    year: '2021',
    title:
      'Analysis of the Breakthrough Listen signal of interest blc1 with a technosignature verification framework',
    venue: 'Nature Astronomy, 5, 1153–1162',
    href: 'https://doi.org/10.1038/s41550-021-01508-8',
  },
  {
    group: 'second',
    authors: 'Gajjar, V., Perez, K. I., et al.',
    year: '2021',
    title: 'The Breakthrough Listen Search for Intelligent Life Near the Galactic Center I',
    venue: 'The Astronomical Journal, 162:33',
    href: 'https://doi.org/10.3847/1538-3881/abfd36',
    project: '/projects#galactic-center-seti',
  },
  {
    group: 'coauthor',
    authors: 'Traas, R., Croft, S., et al., including Perez, K. I.',
    year: '2021',
    title:
      'The Breakthrough Listen Search for Intelligent Life: Searching for Technosignatures in Observations of TESS Targets of Interest',
    venue: 'The Astronomical Journal, 161:286',
    href: 'https://doi.org/10.3847/1538-3881/abf649',
  },
  {
    group: 'note',
    authors: 'Perez, K. I., et al.',
    year: '2022',
    title: 'Breakthrough Listen Search for the WOW! Signal',
    venue: 'Research Notes of the AAS, 6:197',
    href: 'https://doi.org/10.3847/2515-5172/ac9408',
  },
  {
    group: 'note',
    authors: 'Perez, K. I., et al.',
    year: '2020',
    title: 'Breakthrough Listen Search for Technosignatures toward the Kepler-160 System',
    venue: 'Research Notes of the AAS, 4:97',
    href: 'https://doi.org/10.3847/2515-5172/ab9f36',
  },
];
