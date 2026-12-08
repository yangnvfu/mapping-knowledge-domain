import pandas as pd
import json
import os
import random

# ====================== 配置 D:\zstp ======================
WORK_DIR = r"D:\zstp"
PARQUET_FILE = os.path.join(WORK_DIR, "train-00000-of-00001.parquet")
OUT_CSV = os.path.join(WORK_DIR, "poems_clean.csv")
LOG_FILE = os.path.join(WORK_DIR, "data_log.txt")
SAMPLE_FILE = os.path.join(WORK_DIR, "sample_check.csv")
SAMPLE_NUM = 100

def main():
    log_lines = []
    log_lines.append("==== A组数据处理日志 ====")
    log_lines.append(f"原始文件：{PARQUET_FILE}")

    df_raw = pd.read_parquet(PARQUET_FILE)
    total_raw = df_raw.shape[0]

    all_cols = df_raw.columns.tolist()
    print(f"\n>>>Parquet真实字段列表:\n{all_cols}\n")
    log_lines.append(f"原始总记录数：{total_raw}")
    log_lines.append(f"原始字段：{all_cols}")

    # 数据集真实作者字段为 author，不是poet
    key_cols = ["id", "title", "author", "dynasty", "content"]
    exist_key_cols = [c for c in key_cols if c in df_raw.columns]
    log_lines.append(f"\n实际存在关键字段：{exist_key_cols}")

    null_info = df_raw[exist_key_cols].isna().sum()
    log_lines.append("\n关键字段空值统计：")
    for k, v in null_info.items():
        log_lines.append(f"    {k}: {v}")

    # id去重
    if "id" in df_raw.columns:
        dup_count = df_raw["id"].duplicated().sum()
        log_lines.append(f"\nid重复记录数：{dup_count}")
        df = df_raw.drop_duplicates(subset=["id"], keep="first").copy()
    else:
        dup_count = 0
        df = df_raw.copy()
        log_lines.append("\n警告：无id字段，跳过id去重")

    # 字符串去空格
    str_cols = [c for c in ["title", "author", "dynasty"] if c in df.columns]
    for col in str_cols:
        df[col] = df[col].astype(str).str.strip()

    # 过滤空记录
    before_filter = df.shape[0]
    filter_cond = pd.Series([True]*len(df), index=df.index)
    if "id" in df.columns:
        filter_cond &= df["id"].notna()
    if "title" in df.columns:
        filter_cond &= df["title"].notna()
    if "content" in df.columns:
        filter_cond &= df["content"].notna()

    df = df[filter_cond]
    after_filter = df.shape[0]
    filter_del = before_filter - after_filter
    log_lines.append(f"过滤无效记录数：{filter_del}")
    log_lines.append(f"清洗后有效总记录：{df.shape[0]}")

    # 嵌套对象转为JSON字符串，存入CSV
    if "verses" in df.columns:
        df["verses"] = df["verses"].apply(lambda x: json.dumps(x, ensure_ascii=False))
    if "annotations" in df.columns:
        df["annotations"] = df["annotations"].apply(lambda x: json.dumps(x, ensure_ascii=False))

    # 输出文件
    df.to_csv(OUT_CSV, index=False, encoding="utf-8-sig")
    log_lines.append(f"\n已输出清洗数据集：{OUT_CSV}")

    # 抽样样本
    if len(df) >= SAMPLE_NUM:
        df_sample = df.sample(n=SAMPLE_NUM, random_state=42)
    else:
        df_sample = df.copy()
    df_sample.to_csv(SAMPLE_FILE, index=False, encoding="utf-8-sig")
    log_lines.append(f"已输出人工抽样样本 {len(df_sample)} 条：{SAMPLE_FILE}")

    # 写日志
    with open(LOG_FILE, "w", encoding="utf-8") as f:
        f.write("\n".join(log_lines))

    print("\n".join(log_lines))
    print("\n==== A组处理全部完成 ====")

if __name__ == "__main__":
    main()
