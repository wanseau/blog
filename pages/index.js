import Head from 'next/head';
import Layout, { siteTitle } from '../components/layout';
import utilStyles from '../styles/utils.module.css';
 
export default function Home() {
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>
      <section className={utilStyles.headingMd}>
        <p>Hello I am Lance Jerald Laxamana.  I am a 3rd year college student studying Information Technology in University of the Assumption. I love reading webnovels and playing games as well as coding some games. My favorite kind of music are R&B and Jazz music. My favorite food is sisig, it's been my comfort food since I was a kid. And I see myself as a Cybersecurity professional, making tons of money just fixing bugs for rich and lazy individuals in the future.</p>
        <p>
          (This is a sample website - you’ll be building a site like this on{' '}
          <a href="https://nextjs.org/learn">our Next.js tutorial</a>.)
        </p>
      </section>
    </Layout>
  );
}
