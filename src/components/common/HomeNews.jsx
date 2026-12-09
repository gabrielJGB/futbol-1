import Loading from "@/components/common/Loading";
import { useHomeArticles } from "@/hooks/useHomeArticles";
import { showNews } from "@/signals/home";
import { timeAgo } from "@/utils/time";
import { NewspaperIcon } from "lucide-preact";
import { Link } from "preact-router/match";
import React from "react";
import useSWR from "swr";

const HomeNews = ({ date }) => {
  const { data, error, loading } = useHomeArticles(
    new Date().getMinutes() % 10,
  );

  if (loading) return <Loading />;

  if (error) return <></>;

  return (
    <div
      className={`col-start-2 md:overflow-hidden overflow-y-scroll z-1 md:block flex justify-between flex-col md:p-0 p-2 md:bg-transparent bg-[rgb(0,0,0,0.9)] md:h-auto h-[100vh] md:w-full  transition-all fixed right-0 pb-30 ${showNews.value ? "md:relative -bottom-[0%]" : "md:relative -bottom-[100%]"} md:pt-0 pt-[50px] md:mt-2`}
    >
      <h2 className="font-semibold text-[20px]  text-primary my-2">
        Últimos videos
      </h2>
      <div className="flex flex-col md:gap-2 gap-1">
        {data?.articles
          .filter((x) => x.categories[0].description != "Copa ORO")
          .map((article, i) => (
            <Link
              key={i}
              // @ts-ignore
              href={`/${article.type === "dStory" ? "article" : "video"}/${article.id}`}
              className={`relative isolate   text-white px-2 py-1 rounded-xs before:content-[] before:absolute before:inset-0 before:bg-black/70 before:-z-10 border-[1px] border-black hover:border-primary`}
              title={article.description}
              style={{
                backgroundImage: `url(${article.images[0].url})`,
                backgroundSize: "cover",
                backgroundPositionY: "25%",
              }}
            >


              <div className="z-10 flex flex-col gap-1 w-full text-shadow-lg text-shadow-black font-semibold">

                <div className="flex flex-row items-center justify-between gap-1 uppercase text-[9px] italic">
                  <div className="text-gray-400  ">
                    {article.categories.find(
                      (c) => c.type === "league" && c.description != "Fútbol",
                    )?.description ?? article.categories[0].description}
                  </div>
                  <div className="text-gray-400  ">
                    {timeAgo(new Date(article.published))}
                  </div>
                </div>

                <div className="md:text-[15px]   flex flex-row items-center gap-1">
                  {article.headline}
                </div>
              </div>
            </Link>
          ))}
      </div>
    </div>
  );
};

export default HomeNews;
