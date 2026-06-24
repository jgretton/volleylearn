import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
	return (
		<div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 ">
			<main className="flex flex-1 w-full max-w-7xl flex-col px-16 bg-white">
				<header className="mt-10">
					<h1 className="text-xl font-semibold text-center">VolleyLearn</h1>
				</header>

				<section className="mt-10">
					<h2>Serve receive rotations</h2>

					<article className="mt-10">
						<div className="max-w-sm w-full border border-slate-300 rounded-md overflow-hidden">
							<div className="h-40 w-full bg-slate-300"></div>
							<div className="flex flex-col gap-1 p-2">
								Where to stand to receive serve in all six rotations.
								<p className="text-sm text-slate-600">
									Where to stand to receive serve in all six rotations.
								</p>
								<div className="flex flex-row justify-between mt-2">
									<span className="text-sm text-slate-600">Beginner</span>
									<Link
										href={'/guides/5-1'}
										className="text-sm inline-flex items-center gap-1 hover:underline"
									>
										Start Learning <ArrowRight size={16} />
									</Link>
								</div>
							</div>
						</div>
					</article>
				</section>
			</main>
		</div>
	);
}
