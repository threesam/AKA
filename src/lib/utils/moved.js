// Pages the old WordPress site had that no longer exist under their own name.
// Articles are not listed: they kept their slug and are looked up as posts.

// Single-event albums, now sampled together in the Protest Photography pages.
const ALBUMS = `
1-2-3-4-you-started-the-class-war-dc-may-day
actonclimate-solidarity-march-in-dc
backbone-campaign-lights-dc
baltimoreuprising-dc-solidarity
baltimoreuprising-rally-march-saturday-may-2nd
black-lives-matter-across-the-spectrum-a-protest-in-pictures
break-fast-literally
closegitmo
code-pink-protests-saudi-arabia
code-pink-shatters-a-sociopaths-echo-chamber
d12-morning
d12-noon-red-lines
dc-solidaritywithstandingrock-march-sit
disarmaipac-dumptrump
dncinphl
flood-congress-no-tpp-no-fast-track
frack-off
free-dc
from-nyc-with-activism
from-paris-with-power
greed-kills-no-tpp
house-blacklivesmatter-capitol
lock-dnc-hq
make-dc-sanctuary-city
much-less-than-a-million-maga-march
native-nations-rise
no-tpp-no-fast-track
no-tpp-no-trump-people-planet-profit
nodapl-laststand-dc
pancakes-not-pipelines
protest-the-rally
puppetry-jumbotron-take-fcc
republicans-want-netneutrality
senate-hearing-on-afghanistan
shellno-luminary-flotilla
shining-a-light-in-dc
stand-up-fight-back-rain-or-shine
stop-line-3-comes-to-dc
stopthebans-mybodymychoice
stopthefercus
streets-images-j20
sunsetthepatriotact
sweet-potatoes-not-pipelines
telecom-prom-protest
the-longworth-house-building
the-people-against-tpp
todays-featured-speaker-war-criminal
tpp-tours-dc-embassies
us-out-of-the-middle-east
`
  .trim()
  .split("\n");

const MOVED = new Map([
  ...ALBUMS.map((slug) => [slug, "/art/protest-photography"]),
  ["about", "/about"],
  ["act-out-spoken-word", "/art/act-out"],
  ["act-out-will-be-ending", "/art/act-out"],
  ["author", "/about"],
  ["blog", "/"],
  ["contact", "/about"],
  ["contact-us", "/about"],
  ["eleanor", "/about"],
  ["get-involved", "/about"],
  ["live-and-digital-screening-of-hard-road-of-hope", "/art/hard-road-of-hope"],
  ["news", "/"],
  ["performance", "/"],
  ["product/paradigm-lost", "/art/paradigm-lost-digital-pdf"],
  ["pyre", "/art/pyre-music-video"],
  ["pyre...", "/art/pyre-music-video"],
  ["yom-kippur-יום-כפור", "/art/yom-kippur"],
]);

/**
 * The post slug an old address belongs to. Photos had their own page below
 * the album, as in /pancakes-not-pipelines/lady-liberty-and-tree-copy-small.
 * @param {string} path
 */
export const oldSlug = (path) => path.replace(/^art\//, "").split("/")[0];

/**
 * Where an old address lives now, or undefined when nothing replaced it.
 * @param {string} path
 */
export const movedTo = (path) => MOVED.get(path) ?? MOVED.get(oldSlug(path));
