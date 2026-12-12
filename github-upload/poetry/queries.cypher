// 按诗人查询作品
MATCH (author:PoetryNode:Poet {name: '李白'})-[:创作]->(poem:Poem)
RETURN poem.id AS 诗词ID, poem.title AS 标题
ORDER BY 诗词ID
LIMIT 30;

// 可视化朝代、诗人、诗与意象的路径
MATCH path = (:Dynasty {name: '唐'})<-[:所属朝代]-(:PoetryNode:Poet {name: '李白'})
             -[:创作]->(:Poem)-[:包含意象]->(:Imagery {name: '月'})
RETURN path
LIMIT 20;

// 按题材查询诗人分布，仅统计已复核题材
MATCH (author:PoetryNode:Poet)-[:创作]->(poem:Poem)
      -[tag:归属题材 {review_status: '已复核'}]->(:Theme {name: '羁旅思乡'})
RETURN author.name AS 诗人, count(DISTINCT poem) AS 诗记录数
ORDER BY 诗记录数 DESC, 诗人;

// 同一首诗包含「月」和「酒」
MATCH (:Imagery {name: '月'})<-[:包含意象]-(poem:PoetryNode:Poem)
      -[:包含意象]->(:Imagery {name: '酒'})
RETURN poem.id AS 诗词ID, poem.title AS 标题
ORDER BY 诗词ID
LIMIT 30;

// 查询诗的正文、收录信息与来源链接
MATCH (poem:PoetryNode:Poem {id: 'T012357'})-[:收录于]->(collection:Collection)
RETURN poem.title AS 标题, poem.content AS 正文, collection.name AS 诗集, poem.source AS 来源;
