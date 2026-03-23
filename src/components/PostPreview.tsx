import Image from "next/image";
import Link from "next/link";

const PostPreview = ({ post }: { post: any }) => {
    const { documentId, title, excerpt, date, images } = post;
    const image = images?.[0];
    const category = post.categories?.[0];

    return (
        <div className="post">
            <div className="post-img">
                {image ? (
                    <Image alt={image.alt} src={image.url} width="578" height="325" unoptimized />
                ) : (
                    <div className="placeholder"></div>
                )}
            </div>

            <div className="post-text">
                <h3>
                    <Link href={`/posts/${documentId}`}>
                        {title}
                    </Link>
                </h3>
                <span>
                    {
                        category ? (
                            <Link href={`/categories/${category.id}`}>
                                {category.name}
                            </Link>
                        ) : null

                    }
                </span>

                <span className="bar"></span>

                <span>{date}</span>

                <p>{excerpt.substring(0, 150)}...</p>

                <span className="bar"></span>

                <span>
                    <Link href={`/posts/${documentId}`} className="btn btn-black">
                        Read more
                    </Link>
                </span>
            </div>

        </div>
    )
}

export default PostPreview;