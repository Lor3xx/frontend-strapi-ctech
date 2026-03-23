import Link from "next/link";
import Image from "next/image";
import { getPost } from "../../../../api/strapi";
import ReactMarkdown from "react-markdown";

const PostPage = async ({ params }: any) => {
  const resolvedParams = await params;

  const documentId = resolvedParams.documentId;

  const post = await getPost(documentId);
  const { title, excerpt, content, date, images, categories, tags } = post;

  return (
    <div>
        <main>
            <section className="post-detail">
                <div className="container">
                    <h1>{title}</h1>
                    <small>{date}</small>
                    <p>{excerpt}</p>
                    <ReactMarkdown>{content}</ReactMarkdown>
                </div>
            </section>

            <section className="post-category-tags">
                <div className="container">
                    <div className="category">
                        <h4>CATEGORIE:</h4>
                        {
                            categories?.map((category) => (
                                <Link key={category.id} href={`/categories/${category.id}`} className="category-link btn">
                                    {category.name}
                                </Link>
                            ))

                        }
                    </div>
                    <div className="tags">
                        <h4>TAG:</h4>
                        {
                            tags?.map((tag) => (
                                <Link key={tag.id} href={`/tags/${tag.id}`} className="tag-link btn">
                                    {tag.name}
                                </Link>
                            ))
                        }
                    </div>

                </div>

            </section>

            <section className="post-author">
                <div className="container">
                    <div className="author-logo">
                        <Image src="/images/author.jpg" alt="Author" width={100} height={100} className="rounded-full" />
                    </div>
                    <div className="author-text">
                        <h2>
                            <Link href="/#author">
                                Lorenzo
                            </Link>
                        </h2>
                        <div className="author-comment">
                            Frontend Developer
                        </div>

                    </div>
                </div>
            </section>
        </main>
    </div>
  );
};

export default PostPage;