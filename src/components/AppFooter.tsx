import Image from "next/image";
import Link from "next/link";
import { CategoryDatum } from "../../types/category-response";
import { getCategories, getLastPosts, getTags } from "../../api/strapi";
import { TagDatum } from "../../types/tag-response";
import { LastPostDatum } from "../../types/last-post-response";

const AppFooter = async () => {
    const categories = await getCategories();
    const tags = await getTags();
    const posts = await getLastPosts(3);

    return (
        <footer>
            <section className="footer-top">
                <div className="container">
                    <div className="footer-tab footer-info">
                        <div className="footer-logo logo-container">
                           <Image src="/images/logo.png" alt="C Tech Logo" width={100} height={100} />
                        </div>
                        <p>
                            Miglior blog di tecnologia.
                        </p>
                    </div>

                    <div className="footer-tab footer-nav">
                        <h3>Categories</h3>
                        <ul>
                            {
                                categories.map((category: CategoryDatum) => (
                                    <li key={category.documentId}>
                                        <Link href={`/categories/${category.documentId}`} className="btn btn-black">
                                            {category.name}
                                        </Link>
                                    </li>
                                ))
                            }
                        </ul>
                    </div>

                    <div className="footer-tab footer-tags">
                        <h3>Tags</h3>
                        {
                            tags.map((tag: TagDatum) => (
                                <Link key={tag.documentId} href={`/tags/${tag.documentId}`} className="btn btn-white btn-full btn-full-white">
                                    {tag.name}
                                </Link>
                            ))
                        }
                    </div>

                    <div className="footer-tab footer-posts">
                        <h3>Recent Posts</h3>
                        {
                            posts.map((post: LastPostDatum) => (
                                <Link key={post.documentId} href={`/posts/${post.documentId}`} className="btn btn-black">
                                    {post.title}
                                </Link>
                            ))
                        }

                    </div>
                </div>
            </section>
        </footer>
    )
}

export default AppFooter;