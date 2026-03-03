#!/usr/bin/env python3
"""
YouTube to MP3 Downloader
--------------------------
Install dependencies first:
    pip install yt-dlp
    
Install FFmpeg:
    macOS  : brew install ffmpeg
    Ubuntu : sudo apt install ffmpeg -y
    Windows: https://www.gyan.dev/ffmpeg/builds/  (add bin/ folder to PATH)

Run:
    python yt_to_mp3.py
"""

import os
import sys
import subprocess


def install_yt_dlp():
    print("[*] Installing yt-dlp...")
    subprocess.check_call([sys.executable, "-m", "pip", "install", "--upgrade", "yt-dlp"])
    print("[+] yt-dlp installed successfully.\n")


try:
    import yt_dlp
except ImportError:
    install_yt_dlp()
    import yt_dlp


def progress_hook(d):
    if d["status"] == "downloading":
        percent   = d.get("_percent_str", "?%").strip()
        speed     = d.get("_speed_str", "?").strip()
        eta       = d.get("_eta_str", "?").strip()
        print(f"\r  Downloading: {percent}  |  Speed: {speed}  |  ETA: {eta}   ", end="", flush=True)

    elif d["status"] == "finished":
        print(f"\r  Download complete. Converting to MP3...                        ")


def download_audio(url, save_folder, quality, audio_format):
    os.makedirs(save_folder, exist_ok=True)

    ydl_opts = {
        "format": "bestaudio/best",
        "outtmpl": os.path.join(save_folder, "%(title)s.%(ext)s"),
        "postprocessors": [
            {
                "key": "FFmpegExtractAudio",
                "preferredcodec": audio_format,
                "preferredquality": quality,
            }
        ],
        "progress_hooks": [progress_hook],
        "quiet": True,
        "no_warnings": True,
        "ignoreerrors": False,
        "noplaylist": True,   # single video only; change to False for playlists
    }

    print(f"\n[*] Fetching video info...")

    try:
        with yt_dlp.YoutubeDL({"quiet": True, "no_warnings": True}) as ydl:
            info = ydl.extract_info(url, download=False)

        print(f"    Title    : {info.get('title', 'N/A')}")
        print(f"    Channel  : {info.get('uploader', 'N/A')}")
        duration = info.get("duration", 0)
        print(f"    Duration : {duration // 60}m {duration % 60}s")
        print(f"    Format   : {audio_format.upper()} @ {quality} kbps")
        print(f"    Save to  : {save_folder}\n")

    except Exception as e:
        print(f"[!] Could not fetch video info: {e}")
        print("[*] Trying to download anyway...\n")

    try:
        with yt_dlp.YoutubeDL(ydl_opts) as ydl:
            ydl.download([url])
        print(f"\n[+] Done! File saved in: {save_folder}\n")

    except yt_dlp.utils.DownloadError as e:
        msg = str(e).lower()
        print(f"\n[!] Download failed.")
        if "ffmpeg" in msg:
            print("    Reason : FFmpeg is not installed or not in PATH.")
            print("    Fix    :")
            print("      macOS  -> brew install ffmpeg")
            print("      Ubuntu -> sudo apt install ffmpeg -y")
            print("      Windows-> https://www.gyan.dev/ffmpeg/builds/")
        elif "private" in msg:
            print("    Reason : This video is private.")
        elif "unavailable" in msg or "not available" in msg:
            print("    Reason : Video is unavailable in your region.")
        elif "sign in" in msg or "login" in msg:
            print("    Reason : Video requires login (age-restricted).")
            print("    Fix    : Uncomment the cookiesfrombrowser line in ydl_opts.")
        else:
            print(f"    Error  : {e}")


def main():
    print("=" * 50)
    print("      YouTube  →  MP3 Downloader")
    print("=" * 50)

    # --- URL ---
    url = input("\nEnter YouTube URL: ").strip()
    if not url:
        print("[!] No URL entered. Exiting.")
        sys.exit(1)

    # --- Output folder ---
    default_folder = os.path.join(os.path.expanduser("~"), "Downloads", "YouTube_MP3")
    folder_input = input(f"Save folder [{default_folder}]: ").strip()
    save_folder = folder_input if folder_input else default_folder

    # --- Quality ---
    print("\nQuality:")
    print("  1. 320 kbps  (Best quality, larger file)")
    print("  2. 192 kbps  (Great quality)  [default]")
    print("  3. 128 kbps  (Good quality, smaller file)")
    print("  4. 96  kbps  (Smaller file)")
    q_map = {"1": "320", "2": "192", "3": "128", "4": "96"}
    q_choice = input("Choose [1-4, default=2]: ").strip()
    quality = q_map.get(q_choice, "192")

    # --- Format ---
    print("\nFormat:")
    print("  1. mp3   [default]")
    print("  2. m4a")
    print("  3. wav")
    print("  4. flac")
    f_map = {"1": "mp3", "2": "m4a", "3": "wav", "4": "flac"}
    f_choice = input("Choose [1-4, default=1]: ").strip()
    audio_format = f_map.get(f_choice, "mp3")

    # --- Download ---
    download_audio(url, save_folder, quality, audio_format)


if __name__ == "__main__":
    main()