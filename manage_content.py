#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
@license
SPDX-License-Identifier: Apache-2.0

Zohal Vaslshim Content Operations Tool (مدیریت جامع محتوای وصل شیم)
------------------------------------------------------------
Allows secure administration of all articles, downloads, finder methods,
custom categories, operating systems, and network types in the Zohal system.

Run: python3 manage_content.py
"""

import os
import json
import datetime

DATA_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "src", "data.json")

# Helpers to handle Persian digits conversion
def to_persian_digits(number):
    persian_digits = "۰۱۲۳۴۵۶۷۸۹"
    return "".join(persian_digits[int(digit)] if digit.isdigit() else digit for digit in str(number))

def get_current_jalali_date_approx():
    today = datetime.date.today()
    return f"۱۴۰۵/۰۳/{to_persian_digits(today.day).zfill(2)}"

def load_data():
    if not os.path.exists(DATA_PATH):
        print(f"[-] Error: {DATA_PATH} not found. Creating a blank structure...")
        return {
            "articles": [],
            "downloads": [],
            "finderMethods": [],
            "osOptions": [],
            "ispOptions": []
        }
    
    try:
        with open(DATA_PATH, 'r', encoding='utf-8') as f:
            data = json.load(f)
            # Guarantee dynamic key structures exist
            if "articles" not in data: data["articles"] = []
            if "downloads" not in data: data["downloads"] = []
            if "finderMethods" not in data: data["finderMethods"] = []
            if "osOptions" not in data:
                data["osOptions"] = [
                    { "value": "android", "labelFa": "اندروید", "labelEn": "Android" },
                    { "value": "ios", "labelFa": "آیفون / آیپد (iOS)", "labelEn": "iPhone / iPad (iOS)" },
                    { "value": "windows", "labelFa": "ویندوز", "labelEn": "Windows" },
                    { "value": "macos", "labelFa": "مک‌اواس", "labelEn": "macOS" }
                ]
            if "ispOptions" not in data:
                data["ispOptions"] = [
                    { "value": "irancell_hamrah", "labelFa": "ایرانسل / همراه اول", "labelEn": "Irancell / Hamrah Aval" },
                    { "value": "rightel", "labelFa": "رایتل", "labelEn": "Rightel" },
                    { "value": "adsl", "labelFa": "اینترنت خانگی / ADSL", "labelEn": "Home Broadband / ADSL" },
                    { "value": "all", "labelFa": "همه اپراتورها", "labelEn": "All Networks" }
                ]
            return data
    except Exception as e:
        print(f"[-] Error reading {DATA_PATH}: {e}")
        return None

def save_data(data):
    try:
        with open(DATA_PATH, 'w', encoding='utf-8') as f:
            json.dump(data, f, ensure_ascii=False, indent=2)
        print("[+] SUCCESS: Database 'src/data.json' updated successfully!")
        return True
    except Exception as e:
        print(f"[-] Error writing to {DATA_PATH}: {e}")
        return False

def show_header():
    os.system('cls' if os.name == 'nt' else 'clear')
    print("=" * 68)
    print("      ZOHAL \\ VASLSHIM - CENTRAL ADMIN STUDIO (پرتال مدیریت زحل)      ")
    print("        مدیریت محتوا، روش‌های هوشمند میانبر، سیستم‌عامل‌ها و شبکه‌ها        ")
    print("=" * 68)
    print(f" [*] Local Database File: {DATA_PATH}")
    print("-" * 68)

# ----------------- ARTICLES ADMIN -----------------
def run_add_article(data):
    print("\n>>> ADD NEW ARTICLE (ثبت مقاله جدید) <<<")
    print("-" * 45)
    
    title = input("• Title / عنوان مقاله به فارسی: ").strip()
    if not title:
        print("[-] Error: Title cannot be empty!")
        return

    print("\nChoose category / انتخاب دسته‌بندی:")
    print("  1) Tutorial (آموزش)")
    print("  2) Article (مقاله)")
    print("  3) Announcement (اطلاعیه)")
    print("  4) Custom Category (ثبت دسته‌بندی دلخواه با شناسه انگلیسی و برچسب فارسی)")
    cat_choice = input("Select [1-4] (Default: 1): ").strip()
    
    category = "tutorial"
    cat_fa = "آموزش"
    if cat_choice == "2":
        category = "article"
        cat_fa = "مقاله"
    elif cat_choice == "3":
        category = "announcement"
        cat_fa = "اطلاعیه"
    elif cat_choice == "4":
        category = input("• English Category ID / شناسه انگلیسی دسته (e.g. security): ").strip().lower()
        if not category:
            category = "custom"
        cat_fa = input("• Persian Category Label / نام نمایشی فارسی (e.g. امنیت): ").strip()
        if not cat_fa:
            cat_fa = category.capitalize()

    read_time_str = input("• Estimated reading time / زمان مطالعه تقریبی به دقیقه (Default: 5): ").strip()
    try:
        read_time = int(read_time_str) if read_time_str else 5
    except ValueError:
        read_time = 5

    date_str = input(f"• Date / تاریخ انتشار فارسی (Default: {get_current_jalali_date_approx()}): ").strip()
    if not date_str:
        date_str = get_current_jalali_date_approx()

    summary = input("• Concise Snapshot Summary / خلاصه کوتاه مقاله (یک پاراگراف): ").strip()
    
    print("\n• Enter full content body / شرح کامل مقاله (Enter empty line when done):")
    print("  💡 Formatting Tips / راهنمای غنی‌سازی متن و افزودن دکمه، لینک، کادر و رنگ:")
    print("  -------------------------------------------------------------")
    print("  1. Titles / هدینگ بخش‌ها:  ### عنوان بخش")
    print("  2. Bullets / لیست نقطه‌ای: - متن آیتم")
    print("  3. Standard Links / لینک عادی: [متن لینک](نشانی وب)")
    print("  4. Color Styling / رنگی کردن متن‌ها:")
    print("     • [رنگ:طلایی](متن) یا [color:gold](text)")
    print("     • [رنگ:سبز](متن) یا [color:green](text)")
    print("     • [رنگ:قرمز](متن) یا [color:red](text)")
    print("  5. Styled Boxes / ایجاد کادرهای تمادار (در ابتدای پاراگراف):")
    print("     • [کادر:طلایی]متن کادر یا [box:gold]محتوا")
    print("     • [کادر:سبز]متن کادر یا [box:green]محتوا")
    print("     • [کادر:قرمز]متن کادر یا [box:red]محتوا")
    print("  6. CTA Buttons / افزودن دکمه‌های شکیل تعاملی (در یک خط مجزا):")
    print("     • [دکمه:متن دکمه](نشانی پیوند) یا [button:Button Text](https://link)")
    print("  -------------------------------------------------------------")
    content_lines = []
    while True:
        line = input("  > ")
        if line == "":
            break
        content_lines.append(line)
        
    content = "\n".join(content_lines)

    image_url = input("• Hero Image URL / آدرس تصویر (Default visual placeholder): ").strip()
    if not image_url:
        image_url = "https://images.unsplash.com/photo-1544256718-3bcf237f3974?auto=format&fit=crop&q=80&w=800"

    tags_str = input("• Keywords Tags / کلمات کلیدی فاصله‌گذاری شده با کاما (e.g. سایفون, آموزش, فیلترینگ): ").strip()
    tags = [t.strip() for t in tags_str.split(",") if t.strip()] if tags_str else [cat_fa]

    new_idx = str(max([int(x["id"]) for x in data["articles"]] + [0]) + 1)
    
    new_article = {
        "id": new_idx,
        "title": title,
        "category": category,
        "categoryPersian": cat_fa,
        "readTime": read_time,
        "date": date_str,
        "summary": summary,
        "content": content,
        "imageUrl": image_url,
        "tags": tags
    }

    data["articles"].insert(0, new_article) # Show first
    if save_data(data):
        print(f"\n[+] Article '{title}' added successfully!")

def run_edit_delete_article(data):
    print("\n>>> ARTICLES MANAGEMENT (حذف و ویرایش مقالات) <<<")
    print("-" * 50)
    for i, a in enumerate(data["articles"]):
        print(f"  [{i+1}] - ID: {a['id']} | Category: {a['categoryPersian']} | Title: {a['title']}")
    
    choice = input("\n• Enter index number to modify (or press Enter to cancel): ").strip()
    if not choice:
        return
    
    try:
        idx = int(choice) - 1
        if idx < 0 or idx >= len(data["articles"]):
            print("[-] Invalid index number!")
            return
    except ValueError:
        print("[-] Invalid index!")
        return

    art = data["articles"][idx]
    print(f"\nSelected Article: '{art['title']}'")
    action = input("  Choose action: [D]elete (حذف) / [E]dit (ویرایش) / [C]ancel: ").strip().upper()
    
    if action == "D":
        data["articles"].pop(idx)
        if save_data(data):
            print("[+] Article deleted successfully!")
    elif action == "E":
        print("\nEntering Edit Mode (Press Enter to keep current values):")
        
        title = input(f"• Title [{art['title']}]: ").strip() or art['title']
        summary = input(f"• Summary [{art['summary']}]: ").strip() or art['summary']
        
        print(f"• Content (Length: {len(art['content'])} chars). Do you want to edit it? (y/N)")
        edit_content_choice = input("> ").strip().lower()
        content = art['content']
        if edit_content_choice == 'y':
            print("Enter new content (press Enter on empty line to finish):")
            content_lines = []
            while True:
                line = input("  > ")
                if line == "":
                    break
                content_lines.append(line)
            if content_lines:
                content = "\n".join(content_lines)
                
        art['title'] = title
        art['summary'] = summary
        art['content'] = content
        
        if save_data(data):
            print("[+] Article updated successfully!")

# ----------------- DOWNLOADS ADMIN -----------------
def run_add_download(data):
    print("\n>>> ADD DOWNLOAD CLIENT (ثبت ابزار دانلود مستقیم) <<<")
    print("-" * 55)
    
    title = input("• Client Name / نام فایل (e.g. کاندوییت نسخه ۲.۵): ").strip()
    if not title:
        print("[-] Client Name is required!")
        return

    version = input("• Version / نسخه (e.g. 2.5.0): ").strip() or "1.0.0"

    print("\nSelect Operating System / سیستم‌عامل هدف:")
    for i, os_opt in enumerate(data["osOptions"]):
        print(f"  {i+1}) {os_opt['labelEn']} ({os_opt['labelFa']}) [code: '{os_opt['value']}']")
    print(f"  {len(data['osOptions'])+1}) Custom or All (عمومی)")
    
    os_choice = input(f"Select [1-{len(data['osOptions'])+1}] (Default: 1): ").strip()
    os_type = "android"
    
    try:
        os_idx = int(os_choice) - 1
        if 0 <= os_idx < len(data["osOptions"]):
            os_type = data["osOptions"][os_idx]["value"]
        else:
            os_type = "all"
    except ValueError:
        os_type = "android"

    file_size = input("• Approximate File Size / حجم تقریبی فایل (e.g. ۱۲.۵ مگابایت): ").strip() or "۱۰ مگابایت"
    download_url = input("• Direct Download Link / لینک دانلود مستقیم فایل: ").strip() or "https://github.com"
    updated_at = input("• Updated label / برچسب بروزرسانی (Default: امروز): ").strip() or "امروز"
    description = input("• Short tool description / توضیح کوتاه فارسی در خصوص عملکرد: ").strip() or "ابزار قدرتمند عبور از فیلترینگ با امنیت بالا."

    new_id = "d" + str(max([int(x["id"].replace("d", "")) for x in data["downloads"] if x["id"].startswith("d")] + [0]) + 1)

    new_download = {
        "id": new_id,
        "title": title,
        "titlePersian": title,
        "version": version,
        "os": os_type,
        "fileSize": file_size,
        "downloadUrl": download_url,
        "updatedAt": updated_at,
        "description": description
    }

    data["downloads"].insert(0, new_download)
    if save_data(data):
        print(f"\n[+] Download client '{title}' added successfully!")

def run_edit_delete_download(data):
    print("\n>>> DOWNLOADS MANAGEMENT (حذف و ویرایش ابزارهای دانلود) <<<")
    print("-" * 55)
    for i, d in enumerate(data["downloads"]):
        print(f"  [{i+1}] - ID: {d['id']} | OS: {d['os'].upper()} | {d['titlePersian']} (Ver: {d['version']})")
        
    choice = input("\n• Enter index number to modify (or press Enter to cancel): ").strip()
    if not choice:
        return
    
    try:
        idx = int(choice) - 1
        if idx < 0 or idx >= len(data["downloads"]):
            print("[-] Invalid index number!")
            return
    except ValueError:
        print("[-] Invalid index!")
        return

    dl = data["downloads"][idx]
    print(f"\nSelected Tool: '{dl['titlePersian']}'")
    action = input("  Choose action: [D]elete (حذف) / [E]dit (ویرایش) / [C]ancel: ").strip().upper()
    
    if action == "D":
        data["downloads"].pop(idx)
        if save_data(data):
            print("[+] Download client deleted successfully!")
    elif action == "E":
        print("\nEntering Edit Mode (Press Enter to keep current values):")
        
        title = input(f"• Name [{dl['titlePersian']}]: ").strip() or dl['titlePersian']
        version = input(f"• Version [{dl['version']}]: ").strip() or dl['version']
        file_size = input(f"• Size [{dl['fileSize']}]: ").strip() or dl['fileSize']
        download_url = input(f"• URL [{dl['downloadUrl']}]: ").strip() or dl['downloadUrl']
        description = input(f"• Description [{dl['description']}]: ").strip() or dl['description']
        
        dl['title'] = title
        dl['titlePersian'] = title
        dl['version'] = version
        dl['fileSize'] = file_size
        dl['downloadUrl'] = download_url
        dl['description'] = description
        
        if save_data(data):
            print("[+] Download client updated successfully!")

# ----------------- SMART FINDER METHODS ADMIN -----------------
def run_finder_methods_admin(data):
    while True:
        show_header()
        print(">>> SMART FINDER METHODS ADMIN (مدیریت روش‌های هوشمند جست‌وجو گر) <<<")
        print("-" * 65)
        for i, m in enumerate(data["finderMethods"]):
            print(f"  [{i+1}] - OS: {m['os'].upper()} | ISP: {m['isp']} | Title: {m['title']}")
        print("-" * 65)
        print("  [A] Add New Method / ثبت روش میانبر جدید")
        print("  [E] Edit Existing Method / ویرایش روش موجود")
        print("  [D] Delete Method / حذف روش")
        print("  [B] Back to Main Menu / بازگشت به منوی اصلی")
        print("-" * 65)
        
        choice = input("Enter choice: ").strip().upper()
        if choice == "B" or not choice:
            break
        
        if choice == "A":
            print("\n>>> ADD SMART FINDER METHOD <<<")
            title = input("• Title / عنوان روش (به فارسی): ").strip()
            if not title:
                print("[-] Error: Title is required!")
                continue
                
            # OS Selection
            print("\nSelect OS / سیستم‌عامل:")
            for j, os_opt in enumerate(data["osOptions"]):
                print(f"  {j+1}) {os_opt['labelFa']} (value: '{os_opt['value']}')")
            os_sel = input("Select number (or type custom value): ").strip()
            try:
                os_idx = int(os_sel) - 1
                if 0 <= os_idx < len(data["osOptions"]):
                    os_val = data["osOptions"][os_idx]["value"]
                else:
                    os_val = os_sel
            except ValueError:
                os_val = os_sel if os_sel else "all"
                
            # ISP Selection
            print("\nSelect ISP / نوع اینترنت:")
            for j, isp_opt in enumerate(data["ispOptions"]):
                print(f"  {j+1}) {isp_opt['labelFa']} (value: '{isp_opt['value']}')")
            isp_sel = input("Select number (or type custom value): ").strip()
            try:
                isp_idx = int(isp_sel) - 1
                if 0 <= isp_idx < len(data["ispOptions"]):
                    isp_val = data["ispOptions"][isp_idx]["value"]
                else:
                    isp_val = isp_sel
            except ValueError:
                isp_val = isp_sel if isp_sel else "all"

            rec_tool = input("• Recommended Tool / ابزار پیشنهادی (e.g. کاندوییت نسخه ۲.۴): ").strip()
            desc = input("• Brief Description / شرح کوتاه عملکرد: ").strip()
            
            # Step inputs
            print("\nEnter execution steps (Press empty enter to stop):")
            steps = []
            while True:
                step = input(f"  Step {len(steps)+1} > ").strip()
                if not step:
                    break
                steps.append(step)
                
            # Optional Link to Download ID
            print("\nWould you like to link this method to a specific Download Client? (y/N)")
            link_choice = input("> ").strip().lower()
            download_id = ""
            if link_choice == "y":
                print("Select Download client:")
                for j, dl in enumerate(data["downloads"]):
                    print(f"  {j+1}) {dl['titlePersian']} (ID: {dl['id']})")
                dl_sel = input("Choice: ").strip()
                try:
                    dl_idx = int(dl_sel) - 1
                    if 0 <= dl_idx < len(data["downloads"]):
                        download_id = data["downloads"][dl_idx]["id"]
                except ValueError:
                    pass

            new_method = {
                "id": "f" + str(max([int(x["id"].replace("f", "")) for x in data["finderMethods"] if x["id"].startswith("f")] + [0]) + 1),
                "title": title,
                "os": os_val,
                "isp": isp_val,
                "recommendedTool": rec_tool,
                "description": desc,
                "steps": steps
            }
            if download_id:
                new_method["downloadId"] = download_id
                
            data["finderMethods"].append(new_method)
            save_data(data)
            input("\nPress ENTER to continue...")
            
        elif choice == "E":
            idx_str = input("• Enter index number to edit: ").strip()
            try:
                idx = int(idx_str) - 1
                if idx < 0 or idx >= len(data["finderMethods"]):
                    print("[-] Error: Index out of range!")
                    input("\nPress ENTER...")
                    continue
            except ValueError:
                print("[-] Error: Invalid input!")
                input("\nPress ENTER...")
                continue
                
            m = data["finderMethods"][idx]
            print(f"\nEditing: '{m['title']}'")
            m['title'] = input(f"• Title [{m['title']}]: ").strip() or m['title']
            m['description'] = input(f"• Description [{m['description']}]: ").strip() or m['description']
            m['recommendedTool'] = input(f"• Tool [{m['recommendedTool']}]: ").strip() or m['recommendedTool']
            
            print("  Do you want to re-write the steps? (y/N)")
            step_yes = input("> ").strip().lower()
            if step_yes == "y":
                steps = []
                while True:
                    step = input(f"  Step {len(steps)+1} > ").strip()
                    if not step:
                        break
                    steps.append(step)
                if steps:
                    m['steps'] = steps
            
            save_data(data)
            input("\nPress ENTER to continue...")
            
        elif choice == "D":
            idx_str = input("• Enter index number to DELETE: ").strip()
            try:
                idx = int(idx_str) - 1
                if 0 <= idx < len(data["finderMethods"]):
                    target_name = data["finderMethods"][idx]["title"]
                    data["finderMethods"].pop(idx)
                    print(f"[+] Method '{target_name}' deleted!")
                    save_data(data)
                else:
                    print("[-] Index out of range!")
            except ValueError:
                print("[-] Invalid number choice!")
            input("\nPress ENTER to continue...")

# ----------------- OS / PLATFORMS ADMIN -----------------
def run_os_options_admin(data):
    while True:
        show_header()
        print(">>> OS OPTIONS ADMIN (مدیریت سیستم‌عامل‌ها جهت جستجوگر) <<<")
        print("-" * 65)
        for i, os_opt in enumerate(data["osOptions"]):
            print(f"  [{i+1}] - Key value: '{os_opt['value']}' | labelFa: '{os_opt['labelFa']}' | labelEn: '{os_opt['labelEn']}'")
        print("-" * 65)
        print("  [A] Add New OS / سیستم‌عامل جدید")
        print("  [E] Edit OS Labels / ویرایش برچسب‌ها")
        print("  [D] Delete OS / حذف سیستم‌عامل")
        print("  [B] Back to Main Menu / بازگشت")
        print("-" * 65)
        
        choice = input("Enter choice: ").strip().upper()
        if choice == "B" or not choice:
            break
            
        if choice == "A":
            val = input("• English ID / شناسه یکتا انگلیسی (e.g. linux): ").strip().lower()
            if not val:
                print("[-] ID cannot be empty!")
                continue
            lbl_fa = input("• Persian display label / برچسب فارسی (e.g. لینوکس): ").strip()
            lbl_en = input("• English display label / برچسب انگلیسی (e.g. Linux): ").strip()
            
            data["osOptions"].append({
                "value": val,
                "labelFa": lbl_fa if lbl_fa else val.capitalize(),
                "labelEn": lbl_en if lbl_en else val.capitalize()
            })
            save_data(data)
            input("\nPress ENTER...")
            
        elif choice == "E":
            idx_str = input("• Enter index number to edit: ").strip()
            try:
                idx = int(idx_str) - 1
                if 0 <= idx < len(data["osOptions"]):
                     o = data["osOptions"][idx]
                     o['labelFa'] = input(f"• Label Persian [{o['labelFa']}]: ").strip() or o['labelFa']
                     o['labelEn'] = input(f"• Label English [{o['labelEn']}]: ").strip() or o['labelEn']
                     save_data(data)
                else:
                    print("[-] Out of range!")
            except ValueError:
                pass
            input("\nPress ENTER...")
            
        elif choice == "D":
            idx_str = input("• Enter index number to DELETE: ").strip()
            try:
                idx = int(idx_str) - 1
                if 0 <= idx < len(data["osOptions"]):
                     popped = data["osOptions"].pop(idx)
                     print(f"[+] Deleted platform mapping: {popped['value']}")
                     save_data(data)
                else:
                    print("[-] Out of range!")
            except ValueError:
                pass
            input("\nPress ENTER...")

# ----------------- ISP / NETWORK ADMIN -----------------
def run_isp_options_admin(data):
    while True:
        show_header()
        print(">>> ISP OPTIONS ADMIN (مدیریت نوع اینترنت و اپراتورها) <<<")
        print("-" * 65)
        for i, isp_opt in enumerate(data["ispOptions"]):
            print(f"  [{i+1}] - Key value: '{isp_opt['value']}' | labelFa: '{isp_opt['labelFa']}' | labelEn: '{isp_opt['labelEn']}'")
        print("-" * 65)
        print("  [A] Add New Network / ثبت اینترنت یا اپراتور جدید")
        print("  [E] Edit Network Labels / ویرایش برچسب‌ها")
        print("  [D] Delete Network / حذف شبکه")
        print("  [B] Back to Main Menu / بازگشت")
        print("-" * 65)
        
        choice = input("Enter choice: ").strip().upper()
        if choice == "B" or not choice:
            break
            
        if choice == "A":
            val = input("• English ID / شناسه یکتا انگلیسی (e.g. mokhaberat): ").strip().lower()
            if not val:
                print("[-] ID cannot be empty!")
                continue
            lbl_fa = input("• Persian display label / برچسب فارسی (e.g. مخابرات): ").strip()
            lbl_en = input("• English display label / برچسب انگلیسی (e.g. TCI Broadband): ").strip()
            
            data["ispOptions"].append({
                "value": val,
                "labelFa": lbl_fa if lbl_fa else val.capitalize(),
                "labelEn": lbl_en if lbl_en else val.capitalize()
            })
            save_data(data)
            input("\nPress ENTER...")
            
        elif choice == "E":
            idx_str = input("• Enter index number to edit: ").strip()
            try:
                idx = int(idx_str) - 1
                if 0 <= idx < len(data["ispOptions"]):
                     o = data["ispOptions"][idx]
                     o['labelFa'] = input(f"• Label Persian [{o['labelFa']}]: ").strip() or o['labelFa']
                     o['labelEn'] = input(f"• Label English [{o['labelEn']}]: ").strip() or o['labelEn']
                     save_data(data)
                else:
                    print("[-] Out of range!")
            except ValueError:
                pass
            input("\nPress ENTER...")
            
        elif choice == "D":
            idx_str = input("• Enter index number to DELETE: ").strip()
            try:
                idx = int(idx_str) - 1
                if 0 <= idx < len(data["ispOptions"]):
                     popped = data["ispOptions"].pop(idx)
                     print(f"[+] Deleted network mapping: {popped['value']}")
                     save_data(data)
                else:
                    print("[-] Out of range!")
            except ValueError:
                pass
            input("\nPress ENTER...")

# ----------------- DATABASE AUDIT LIST -----------------
def list_contents(data):
    print("\n>>> DATABASE DUMP & AUDIT (فهرست کلیه اطلاعات ثبت شده) <<<")
    print("-" * 75)
    print("📰 Articles (مقالات ثبت شده):")
    for a in data["articles"]:
        print(f"  [{a['id']}] - Category: {a['categoryPersian']} | Title: {a['title']}")
        
    print("\n💾 Download Clients (ابزارهای دانلود مستقیم):")
    for d in data["downloads"]:
        print(f"  [{d['id']}] - Platform: {d['os'].upper()} | Version: {d['version']} | {d['titlePersian']}")
        
    print("\n⚡ Smart Finder Paths (راه‌های بهینه جست‌وجو):")
    for m in data["finderMethods"]:
        print(f"  [{m['id']}] - OS: {m['os'].upper()} | ISP: {m['isp']} | Title: {m['title']}")
        
    print("-" * 75)
    input("\nPress ENTER key to return to menu...")

# ----------------- MAIN PROGRAM INTERACTION -----------------
def main():
    data = load_data()
    if data is None:
        return

    while True:
        show_header()
        print("  [1] Add New Article / ثبت مقاله یا فراداده جدید")
        print("  [2] Edit or Remove Article / ویرایش و حذف مطالب")
        print("  [3] Add Download Client / ثبت نرم‌افزار و ابزار نو")
        print("  [4] Edit or Remove Download Tool / ویرایش ابزار دانلود")
        print("  [5] Smart Finder Methods Configuration / پیکربندی روش‌های جستجوگر")
        print("  [6] OS Platform Options Setup / مدیریت سیستم‌عامل‌ها")
        print("  [7] ISP Network Options Setup / مدیریت اپراتورهای شبکه")
        print("  [8] Dump & View All Content Database / گزارش‌گیری کلی مطالب")
        print("  [9] Exit Admin CLI / خروج و ذخیره‌سازی نهایی")
        print("-" * 68)
        
        choice = input("Enter choice [1-9]: ").strip()
        
        if choice == "1":
            run_add_article(data)
            input("\nPress ENTER to continue...")
        elif choice == "2":
            run_edit_delete_article(data)
            input("\nPress ENTER to continue...")
        elif choice == "3":
            run_add_download(data)
            input("\nPress ENTER to continue...")
        elif choice == "4":
            run_edit_delete_download(data)
            input("\nPress ENTER to continue...")
        elif choice == "5":
            run_finder_methods_admin(data)
        elif choice == "6":
            run_os_options_admin(data)
        elif choice == "7":
            run_isp_options_admin(data)
        elif choice == "8":
            list_contents(data)
        elif choice == "9":
            print("\n[-] Exiting Zohal Content Studio CLI. Go ahead and commit/push your changes to update the live system!")
            break
        else:
            print("[-] Invalid selector parameter. Please choose between [1-9].")
            input("\nPress ENTER to retry...")

if __name__ == "__main__":
    main()
