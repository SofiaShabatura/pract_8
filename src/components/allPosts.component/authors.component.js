import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAuthors, getPostsByAuthorId } from "../../services/blogService";
import { Loader } from "../loader.component/loader.component";
import styles from "./authors.module.css";


export const AuthorsComponent = () => {
  const [authors, setAuthors] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const loadAuthors = async () => {
      setIsLoaded(false);

      const authorsData = await getAuthors();

      const authorsWithPosts = await Promise.all(
        authorsData.map(async (author) => {
          const posts = await getPostsByAuthorId(author.id);
          return { ...author, posts };
        })
      );

      setAuthors(authorsWithPosts);
      setIsLoaded(true);
    };

    loadAuthors();
  }, []);

  return (
    <>
      {/* LOADER */}
      <Loader isLoaded={isLoaded} />

      {/* CONTENT */}
      {isLoaded && (
        <div className={styles.container}>
          <h1 className={styles.title}>Authors page</h1>

          {authors.map(author => (
            <div key={author.id} className={styles.authorRow}>
              
              <div className={styles.authorInfo}>
                <div className={styles.avatar}></div>
                <div>
                  <div className={styles.name}>{author.name}</div>
                  <div className={styles.email}>{author.email}</div>
                </div>
              </div>

              <div className={styles.posts}>
                {author.posts.map(post => (
                  <div key={post.id} className={styles.postCard}>
                    <div className={styles.postTitle}>
                      {post.title}
                    </div>

                    <button
                      className={styles.openBtn}
                      onClick={() => navigate(`/posts/${post.id}`)}
                    >
                      open
                    </button>
                  </div>
                ))}
              </div>

            </div>
          ))}
        </div>
      )}
    </>
  );
};
