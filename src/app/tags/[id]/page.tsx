import Head from "next/head";
import { getPostsByTag } from "../../../../api/strapi";
import PostPreview from "@/components/PostPreview";

const TagPage = async ({params}: any) => {
    const resolvedParams = await params;
    const tag = await getPostsByTag(resolvedParams.id);

    return (
        <div>
            <Head>
                <title>C tech - {tag.name}</title>
            </Head>

            <main>
                <section className="jumbo">
                    <div className="container">
                        <h1>Tag: {tag.name}</h1>
                    </div>
                </section>

                <section className="posts">
                    <div className="container">
                        {
                            tag.posts.length > 0 ? (
                                tag.posts.map((post: any) => (
                                    <PostPreview key={post.id} post={post} />
                                ))
                            ) : (
                                <h2>Nessun post trovato con questo tag</h2>
                            )
                        }
                    </div>
                </section>
            </main>
        </div>
    )
}

export default TagPage;