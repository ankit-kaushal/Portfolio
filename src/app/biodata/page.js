import Image from "next/image";
import styles from "./biodata.module.css";
import ProfileActions from "./profile-actions";

export const metadata = {
	title: "Marriage Biodata",
	description: "Marriage biodata for Ankit Kaushal.",
	robots: {
		index: false,
		follow: false,
		googleBot: {
			index: false,
			follow: false,
			noimageindex: true,
		},
	},
};

const familyDetails = [
	{ label: "Father", value: "Shashi Bhushan Ram", note: "Government Teacher" },
	{ label: "Mother", value: "Sarita Kumari", note: "Homemaker" },
	{
		label: "Brother",
		value: "Arpit Kaushal",
		note: "B.Tech graduate; preparing for the Civil Services",
	},
];

const personalDetails = [
	{ label: "Date of birth", value: "28 August 2000", icon: "✳" },
	{ label: "Height", value: "5 ft 3 in", icon: "↕" },
	{ label: "Community", value: "Kumhar", icon: "✦" },
	{ label: "Gotra", value: "Kashyap", icon: "⌘" },
];

export default function BiodataPage() {
	return (
		<main className={styles.page}>
			<div className={styles.pageGlow} aria-hidden="true" />
			<div className={styles.container}>
				<nav className={styles.topbar} aria-label="Profile navigation">
					<a className={styles.brand} href="#top" aria-label="Ankit Kaushal profile">
						<span className={styles.brandMark}>
							A<span>K</span>
						</span>
						<span>PERSONAL PROFILE</span>
					</a>
					<div className={styles.navLinks}>
						<a href="#about">About</a>
						<a href="#family">Family</a>
						<a href="#roots">Roots</a>
					</div>
					<ProfileActions />
				</nav>

				<article className={styles.profile} id="top">
					<section className={styles.hero} aria-labelledby="name">
						<div className={styles.portraitFrame}>
							<Image
								alt="Ankit Kaushal"
								className={styles.portrait}
								height={2017}
								unoptimized
								priority
								src="https://res.cloudinary.com/dm4rbcqca/image/upload/v1796413188/wypwwldelhgh2emv87xm.webp"
								width={1853}
							/>
						</div>

						<div className={styles.heroCopy}>
							<p className={styles.kicker}>
								<span /> A PROFILE FOR A NEW CHAPTER
							</p>
							<h1 id="name">
								Ankit
								<br />
								<em>Kaushal</em>
							</h1>
							<p className={styles.role}>Software Engineer</p>
							<p className={styles.companyLine}>
								Silverlabs India Pvt Ltd <span>(Hyderabad)</span>
							</p>
							<p className={styles.heroText}>
								A Computer Science graduate from IIIT Kalyani, with family roots in
								Bokaro, Jharkhand.
							</p>
							<div className={styles.heroDivider}>
								<span>✧</span>
							</div>
							<div className={styles.heroFacts}>
								<div>
									<span>DATE OF BIRTH</span>
									<strong>28 Aug 2000</strong>
								</div>
								<div>
									<span>HEIGHT</span>
									<strong>5′ 3″</strong>
								</div>
								<div>
									<span>GOTRA</span>
									<strong>Kashyap</strong>
								</div>
							</div>
							<a className={styles.scrollCue} href="#about">
								EXPLORE THE PROFILE <span aria-hidden="true">↓</span>
							</a>
						</div>
					</section>

					<section className={styles.contentGrid} id="about">
						<div className={styles.mainColumn}>
							<div className={styles.sectionTitle}>
								<p className={styles.sectionEyebrow}>
									THE ESSENTIALS <span>01 / 03</span>
								</p>
								<h2>A little about me</h2>
							</div>
							<div className={styles.factGrid}>
								{personalDetails.map(({ label, value, icon }) => (
									<div className={styles.factCard} key={label}>
										<span className={styles.factIcon} aria-hidden="true">
											{icon}
										</span>
										<span className={styles.factLabel}>{label}</span>
										<strong>{value}</strong>
									</div>
								))}
							</div>

							<div className={styles.educationCard}>
								<div className={styles.educationIcon} aria-hidden="true">
									✳
								</div>
								<div>
									<p className={styles.cardEyebrow}>EDUCATION</p>
									<h3>Learning that built the foundation</h3>
									<p>
										B.Tech in Computer Science and Engineering, IIIT Kalyani, West Bengal.
									</p>
									<p>
										Intermediate and Matriculation, Chinmaya Vidyalaya, Bokaro (CBSE).
									</p>
								</div>
							</div>
						</div>

						<aside className={styles.familyCard} id="family">
							<div className={styles.familyCardTop}>
								<p className={styles.sectionEyebrow}>
									THE PEOPLE CLOSEST <span>02 / 03</span>
								</p>
								<h2>My family</h2>
								<p className={styles.familyIntro}>
									My family is based in Bokaro, Jharkhand.
								</p>
							</div>
							<div className={styles.familyTree} aria-hidden="true">
								<div className={styles.familyNode}>
									<span>SR</span><small>FATHER</small>
								</div>
								<div className={styles.familyNode}>
									<span>SK</span><small>MOTHER</small>
								</div>
								<div className={`${styles.familyNode} ${styles.youNode}`}>
									<span>AK</span><small>ANKIT</small>
								</div>
								<div className={styles.familyNode}>
									<span>AK</span><small>BROTHER</small>
								</div>
							</div>
							<details className={styles.familyDetails} open>
								<summary>
									<span>Meet the family</span>
									<span className={styles.summaryIcon} aria-hidden="true">
										+
									</span>
								</summary>
								<div className={styles.familyList}>
									{familyDetails.map(({ label, value, note }) => (
										<div className={styles.familyPerson} key={label}>
											<span className={styles.personDot} />
											<div>
												<span>{label}</span>
												<strong>{value}</strong>
												<small>{note}</small>
											</div>
										</div>
									))}
								</div>
							</details>
						</aside>
					</section>

					<section className={styles.rootsSection} id="roots">
						<div className={styles.rootsHeader}>
							<div className={styles.sectionTitle}>
								<p className={styles.sectionEyebrow}>
									WHERE WE CALL HOME <span>03 / 03</span>
								</p>
								<h2>Our roots</h2>
							</div>
							<p>Family roots in the heart of Jharkhand.</p>
						</div>
						<div className={styles.addressCards}>
							<div className={styles.addressCard}>
								<span className={styles.addressIcon} aria-hidden="true">
									⌖
								</span>
								<div>
									<span>FAMILY HOME</span>
									<address>
										AT: Balrampur, PO: Gangjori, PS:Jaridih
										<br />
										Dist: Bokaro, Jharkhand 829301
									</address>
								</div>
							</div>
							<div className={`${styles.addressCard} ${styles.maternalCard}`}>
								<span className={styles.addressIcon} aria-hidden="true">
									⌖
								</span>
								<div>
									<span>MATERNAL FAMILY HOME</span>
									<address>
										AT+PO: Gangjori, PS:Jaridih
										<br />
										Dist: Bokaro, Jharkhand 829301
									</address>
								</div>
							</div>
						</div>
					</section>

					<footer className={styles.footer}>
						<span className={styles.footerOrnament}>✧</span>
						<p>With warm regards,</p>
						<strong>Ankit Kaushal</strong>
					</footer>
				</article>
			</div>
		</main>
	);
}
