import PostPreview from "@/components/PostPreview";
import { getLastPosts, getPosts } from "../../api/strapi";
import Link from "next/link";
import Image from "next/image";

export default async function Home() {

	const posts = await getPosts();
	const lastPosts = await getLastPosts(5);

	return (
		<div>
			<main>
				<section id="slider">
					<div className="slides-container">
						{
							posts.map((post: any) => {
								const { documentId, title, excerpt, date, images } = post;
								const image = images?.[0];
								const category = post.categories?.[0];

								return (
									<div className="slide" key={documentId}>
										<div className="layer"></div>											
											<div className="slide-img">
												<Image src={image.url} alt={image.alt} width={100} height={100} unoptimized />
												<div className="slide-text">
													<h3>
														<Link href={`/posts/${documentId}`}>
															{title}
														</Link>
													</h3>
													{
														category && (
															<Link key={category.id} href={`/categories/${category.id}`} className="btn">
																{category.name}
															</Link>
														)
													}

													<span className="bar"></span>
													<span className="date">{date}</span>
												</div>
											</div>

									</div>
									
								);
							})
						}
					</div>
				</section>

				<section className="posts">
					<div className="container">
						{
							posts.map((post: any) => {
								return (
									<PostPreview key={post.documentId} post={post} />
								);
							})
						}
					</div>
				</section>

			</main>
			
		</div>
	);
}
