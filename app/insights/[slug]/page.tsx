import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowUpRight } from '@phosphor-icons/react/ssr';
import { insights } from '@/lib/content';
export function generateStaticParams(){return insights.map(n=>({slug:n.slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;return {title:insights.find(n=>n.slug===slug)?.title??'인사이트'};}
export default async function Insight({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const n=insights.find(n=>n.slug===slug);if(!n)notFound();return <main id="main"><section className="page-heading"><div className="container"><div className="breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/#insights">인사이트</Link></div><p className="eyebrow">{n.category} · 인사이트 예시</p><h1>{n.title}</h1><p className="lead">{n.summary}</p></div></section><section className="section"><article className="container article-body detail-body"><p className="article-note">홈페이지의 콘텐츠 구성을 보여주기 위한 예시 글입니다. 실제 기업 소식이나 수행 성과를 다루는 자료가 아닙니다.</p>{n.paragraphs.map(p=><p key={p}>{p}</p>)}<Link className="text-link" href="/#insights">인사이트 목록으로<ArrowUpRight size={18}/></Link></article></section></main>;}
