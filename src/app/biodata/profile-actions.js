"use client";

import { useState } from "react";
import styles from "./biodata.module.css";

const familyAddress =
	"Balrampur, Gangjori, Jaridih, Bokaro, Jharkhand 829301";

export default function ProfileActions({ copyAddress = false }) {
	const [status, setStatus] = useState("");

	async function handleShare() {
		const shareData = {
			title: "Ankit Kaushal — Marriage Biodata",
			text: "Ankit Kaushal’s personal and family profile",
			url: window.location.href,
		};

		try {
			if (navigator.share) {
				await navigator.share(shareData);
				return;
			}

			await navigator.clipboard.writeText(shareData.url);
			setStatus("Profile link copied");
		} catch (error) {
			if (error.name !== "AbortError") setStatus("Could not share right now");
		}
	}

	async function handleCopyAddress() {
		try {
			await navigator.clipboard.writeText(familyAddress);
			setStatus("Address copied");
		} catch {
			setStatus("Could not copy address");
		}
	}

	if (copyAddress) {
		return (
			<>
				<button
					className={styles.copyButton}
					onClick={handleCopyAddress}
					type="button"
				>
					<span aria-hidden="true">▢</span>
					Copy address
				</button>
				<span className={styles.copyStatus} aria-live="polite">{status}</span>
			</>
		);
	}

	return (
		<div className={styles.actions}>
			<button className={styles.actionButton} onClick={handleShare} type="button">
				<span className={styles.actionIcon} aria-hidden="true">↗</span>
				Share
			</button>
			<button
				className={`${styles.actionButton} ${styles.primaryAction}`}
				onClick={() => window.print()}
				type="button"
			>
				<span className={styles.actionIcon} aria-hidden="true">↓</span>
				Save PDF
			</button>
		</div>
	);
}
