import React from 'react';
import styles from './news.module.css';

const News = () => {
    return (
        <div className={styles.news}>
            <h1 className={styles.heading}>News</h1>
            <p className={styles.description}>Latest news and updates about Khelo India Youth Games.</p>
            <ul className={styles.list}>
                <li className={styles.listItem}>Event schedules and timings.</li>
                <li className={styles.listItem}>Player statistics and achievements.</li>
                <li className={styles.listItem}>Highlights of the day.</li>
                <li className={styles.listItem}>Upcoming matches and results.</li>
            </ul>
        </div>
    );
}

export default News;
