#!/usr/bin/env python3
"""pack.py EPISODE.json OUTDIR VIDEO — names the reel #NN_DATE_slug.mp4 and writes the caption/YouTube .txt"""
import json, os, shutil, sys
ep = json.load(open(sys.argv[1])); od = sys.argv[2]; os.makedirs(od, exist_ok=True)
slug = ep["id"].split("_", 1)[1]
name = f"#{ep['n']:02d}_{ep['date']}_{slug}"
shutil.copy(sys.argv[3], f"{od}/{name}.mp4")
tags = " ".join(ep.get("hashtags", []))
txt = f"""INSTAGRAM CAPTION
{ep['caption']}

{tags}

YOUTUBE TITLE
{ep.get('yt_title','')}

YOUTUBE DESCRIPTION
{ep.get('yt_description','')}

YOUTUBE TAGS
{', '.join(ep.get('yt_tags', []))}

POST ON: {ep['date']}  (best time 7–9 PM IST)
"""
open(f"{od}/{name}.txt", "w").write(txt)
print(name)
