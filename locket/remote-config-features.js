var ua = $request.headers["User-Agent"] || $request.headers["user-agent"] || "";
var obj = null;
try { obj = JSON.parse($response.body || "{}"); } catch (e) { obj = null; }
if (obj === null || typeof obj !== "object") { $done({}); } else {

if (/locket/i.test(ua) || obj.entries || obj.state) {
    obj.Attention = "Chúc mừng bạn! Vui lòng không sử dụng chúng dưới mục đích thương mại!";
    obj.entries = obj.entries || {};
    // Firebase bỏ qua entries nếu state là NO_CHANGE/EMPTY_CONFIG -> ép thành UPDATE
    if (obj.state !== "UPDATE") { obj.state = "UPDATE"; }

    Object.assign(obj.entries, {
        feature_gates: JSON.stringify({
            app_icon_picker: "enabled",
            camera_roll: "enabled",
            camera_theme: "enabled",
            locket_views: "enabled",
            long_captions: "enabled",
            longer_video: "enabled",
            unlimited_friends: "enabled",
            priority_support: "enabled",
            profile_badge: "enabled",
            remove_ads: "enabled",
            video: "enabled",
            custom_widget_frames: "enabled",
            streak_recovery: "enabled"
        }),
        upsell_features: JSON.stringify({
            app_icon_picker: true,
            camera_roll: true,
            camera_theme: true,
            locket_views: true,
            remove_ads: true,
            custom_widget_frames: true
        }),
        paywall_presentation_config: JSON.stringify({
            uid: "paywall_testflight",
            onboarding: false,
            after_sent_moment: false,
            on_foreground: false,
            interval: 2592000,
            profile_banner: true
        }),
        feature_discovery_popup_config: JSON.stringify({
            tag: "LOCKET GOLD",
            tag_gradient: true,
            tag_style: "gold_gradient",
            title: "Thông Báo !",
            image_url: "https://avatars.githubusercontent.com/u/135999189?s=400&u=a6b25460050dbb9b2515c131c349b1bb03191521&v=4",
            image_link: "https://avatars.githubusercontent.com/u/135999189?s=400&u=a6b25460050dbb9b2515c131c349b1bb03191521&v=4",
            feature_set: [{
                title: "CarrotCoder 💛",
                body: "Đã kích hoạt thành công Locket Gold VIP 💛"
            }],
            primary_button_title: "Xong",
            campaign: "locket_gold_activation_success_20261205",
            start_at: "2020-01-01T00:00:00",
            end_at: "2099-12-31T23:59:59",
            use_local_time_zone: true
        }),
        android_subscribe_gold_button_enabled: "false",
        profile_badge_visible: "true",
        lunar_new_year_app_icon_enabled: "true"
    });

    Object.assign(obj.entries, {
        history_ads_mode: "off",
        history_ads_prefetch_count: "0",
        history_ads_prefetch_immediate: "false",
        history_ads_prefetch_reroute: "false",
        history_ads_dynamic_insertion: "false",
        history_ads_refresh_prefetch_on_foreground: "false",
        history_ads_floor_price: "0",
        history_ads_floor_price_att: "0",
        history_ad_log_displayed_on_background: "false",
        history_ads_debug_menu: "false",
        sentry_sample_rate: "0",
        sentry_network_tracing: "false",
        sentry_performance_tracking: "false",
        sentry_trace_sample_rate: "0",
        sentry_profiles_sample_rate: "0"
    });

    Object.assign(obj.entries, {
        camera: JSON.stringify({
            gold_max_duration: 60.0,
            goldMaxDuration: 60.0,
            max_duration: 60.0,
            maxDuration: 60.0,
            ultra_wide: true,
            ultraWide: true,
            volume_button: true,
            volumeButton: true,
            flash_button: true,
            telephoto: true,
            srgb: true,
            lanczos: true,
            quality_mbps: 0.6,
            qualityMbps: 0.6
        }),
        camera_roll: JSON.stringify({
            gold_max_duration: 30.0,
            goldMaxDuration: 30.0,
            video_max_duration: 30.0,
            videoMaxDuration: 30.0,
            max_duration: 30.0,
            maxDuration: 30.0,
            trim_max_duration: 30.0,
            trimMaxDuration: 30.0,
            camera_roll_max_duration: 30.0,
            quality_mbps: 0.6,
            qualityMbps: 0.6,
            flash_button: true
        }),
        live_photos: JSON.stringify({
            capture: true,
            video: true,
            viewing: true,
            catch_up: true,
            widget_looping_mode: "never"
        }),
        camera_filter_config: JSON.stringify({"allows_custom_filters":true,"show_filter_button":true,"sheet_enabled":true,"open_sheet_immediately":true,"sheet_filters":[{"title":{"en":"Goofy"},"filter_ids":["okay_wig","influencer","looks_maxxing","toothless","bye_brows"]},{"title":{"en":"Looks"},"filter_ids":["bowling_ball","blonde_bleached","beard","bob_cut","buns","tatted","mohawk","braces","bye_brows"]},{"title":{"en":"Celebrate"},"filter_ids":["slimed","princess","disco_lights","cash_money","happy_birthday"]},{"title":{"en":"Cute"},"filter_ids":["cutesy","sticker_face","flower_crown","love_bug"]},{"title":{"en":"Costumes"},"filter_ids":["wedding","cowboy_cowgirl","giraffe","clown"]},{"title":{"en":"Holidays"},"filter_ids":["easter_bunney_cutout","easter_chick_cutout","bearded","leprechaun","lucky_face","sweet_hearts","elf_cutout","santa_cutout","frosty"]}],"picker_filters":["okay_wig","influencer","looks_maxxing","toothless","bye_brows","bowling_ball","blonde_bleached","beard","bob_cut","buns","tatted","mohawk","braces","slimed","princess","disco_lights","cash_money","happy_birthday","cutesy","sticker_face","flower_crown","love_bug","wedding","cowboy_cowgirl","giraffe","clown","easter_bunney_cutout","easter_chick_cutout","bearded","leprechaun","lucky_face","sweet_hearts","elf_cutout","santa_cutout","frosty"]}),
        ai_stickers: "true", 
        ai_stickers_enabled: "true",
        ai_filter_upsell: "false",
        stickers_feature_enabled: "true",
        stickers_enabled: "true",
        camera_stickers: "true",
        camera_stickers_enabled: "true",
        camera_sticker_button_enabled: "true",
        camera_filter_storage_bucket: "gs://locket-filters",
        camera_filter_fetch_cache_max_age_seconds: "0",
        camera_roll_preview_enabled: "true",
        camera_roll_video_enabled: "true",
        camera_roll_video_upload_enabled: "true",
        internal_camera_roll_video_upload_enabled: "true",
        longer_camera_roll_videos_enabled: "true",
        video_sound_enabled: "true",
        microphone_enabled: "true",
        camera_microphone_enabled: "true",
        audio_session_deactivation_enabled: "true",
        zoom_enabled: "true",
        upload_main: "false",
        upload_main_image_quality: "0.6",
        upload_main_image_size: "1440",
        upload_thumbnail_image_quality: "0.8",
        upload_thumbnail_image_size: "1020"
    });

    Object.assign(obj.entries, {
        max_friends_count: "999999999",
        friend_limit_mode: "0",
        soft_friend_limit_threshold_count: "999999999",
        show_friend_limit_on_cam: "false",
        signup_max_friends_count: "999999999",
        celebrity_inbox_limit: "999999999",
        celebrity_inbox_enabled: "true",
        celebrity_vip_qr_redemption_enabled: "true",
        friend_limit_geo_override: JSON.stringify({ experiments: {}, area_code_overrides: {} }),
        friends_sheet_locket_count_config: JSON.stringify({ items: [ { threshold: 0, icon_name: "heart" }, { threshold: 1, icon_name: "heart.fill" }, { threshold: 10, emoji: "🤍" }, { threshold: 100, emoji: "💛" }, { threshold: 500, emoji: "❤️‍🔥" }, { threshold: 1000, emoji: "🌟🫶🌟" }, { threshold: 2000, emoji: "✨💟✨" }, { threshold: 5000, emoji: "⚡️😵‍💫⚡" }, { threshold: 10000, emoji: "✨⚡️😱⚡✨" } ]}),
        friend_locket_count_config: JSON.stringify({ items: [ { threshold: 0, icon_name: "heart" }, { threshold: 1, icon_name: "heart.fill" }, { threshold: 10, emoji: "🤍" }, { threshold: 100, emoji: "💛" }, { threshold: 500, emoji: "❤️‍🔥" }, { threshold: 1000, emoji: "✨💗✨" }, { threshold: 2000, emoji: "✨️⭐️✨" }, { threshold: 5000, emoji: "✨💎✨" }, { threshold: 10000, emoji: "✨🔐💛✨" } ]}),
        new_friends_monitoring_enabled: "true",
        improved_friend_suggestions: "true",
        show_friend_suggestions_by_default: "true",
        emoji_friend_suggestions: "true",
        prompt_contact_permissions_on_search: "true",
        populate_phone_numbers_from_suggest_friends: "true",
        hide_friends_enabled: "true",
        hide_invite_links: "false",
        hide_skip_contacts: "true",
        show_all_contacts: "true",
        show_invite_suggestions: "true",
        show_no_friends_bottom_sheet: "false",
        signup_allow_skip_add_friends: "true",
        signup_custom_profile_picture: "true",
        user_data_export_enabled: "true",
        username_suggestions_enabled: "true",
    });

    try {
        var streak = JSON.parse(obj.entries.streak_config || "{}");
        streak.minimum_recovery_count = 0;
        streak.minimum_display_count = 0;
        obj.entries.streak_config = JSON.stringify(streak);
    } catch (e) {}

    Object.assign(obj.entries, {
        moment_views_enabled: "true",
        moment_views_v2: "true",
        record_moment_views: "true",
        notify_moment_views: "true",
        get_moment_views_as_cloud_function: "true",
        moment_reactions_v2: "true",
        chat_reactions_enabled: "true",
        conversation_reactions: "true",
        typing_indicators_enabled: "true",
        unsend_message_enabled: "true",
        reply_prototype_enabled: "true",
        messages_integration: "true",
        conversations_enabled: "true",
        fetch_moments_in_conversation: "true",
        hide_chat_button: "false",
        groups_enabled: "true",
        groups_feature_mode: "enabled",
        camera_filter: "true",
        camera_filters_enabled: "true",
        camera_filter_enabled: "true",
        camera_filter_sheet_enabled: "true",
        group_contact_invites_enabled: "true",
        groups_onboarding_accept_invite_preview_enabled: "true",
        chat_hyperlink_enabled_mode: "always_enabled",
        send_to_self_only_mode: "always_enabled",
        time_travel_rewind_v2_enabled: "true",
        conversation_drafts_enabled: "true",
        calendar_delete_moment_enabled: "true",
        calendar_rewind_enabled: "true",
        locket_yearbook_story_sharing_encouraged: "true",
        rollcall_enabled: "true",
        rollcall_comment_actions: "true",
        rollcall_profile_button: "true",
        rollcall_prompt_export_after_share: "true",
        rollcall_confirm_skip_tagging: "true",
        rollcall_profile_memories_enabled: "true",
        rollcall_tap_to_tag_enabled: "true",

        debug_section_in_profile_menu: "true",
        private_mode: "true",
        private_mode_enabled: "true",
        enable_private_mode: "true",
        is_private_mode_enabled: "true",
        viewer_mode: "true",
        viewer_mode_enabled: "true",
        enable_viewer_mode: "true",
        close_friends: "true",
        close_friends_enabled: "true",
        enable_close_friends: "true",
        parent_center: "true",
        poll_caption: "true",
        poll_caption_enabled: "true",
        review_caption_enabled: "true",
        breaking_news_caption_enabled: "true",
        weather_caption_enabled: "true",
        join_community_enabled: "true",
        community_requirements: JSON.stringify({ photos_sent: 0, friends_added: 0 }),
        group_scrapbook_config: JSON.stringify({ enabled: true, locked_state_enabled: false, moment_limit: 99 }),
        birthday_feature_config: JSON.stringify({ profile_menu: true, prompt_interval: 1209600, show_frame: true }),
        profile_friends_button: JSON.stringify({ enabled: true }),
        capture_classification_config: JSON.stringify({ detection: true, debug_caption: false, expanded_sheet_legacy_support: true, display_reaction_suggestions: true }),
        rollcall_comment_replies: "true",
        rollcall_live_activity_enabled: "true",
        rollcall_history_dedup_enabled: "true",
        rollcall_banner_treatment: "image_stack",
        rollcall_invite_link_preview_style: "spread",
        rollcall_share_templates: JSON.stringify({ templates: ["bold","pop_off","stacking","full_screen","shadow_box","collage","pop_collage"], random_order: true }),
        rollcall_tag_friend_sheet_config: JSON.stringify({ enabled: true, suggestion_mode: "none" }),
        rollcall_live_activity_config: JSON.stringify({ empty_previews_by_default: true }),
        rollcall_banner_config: JSON.stringify({ display_mode: "active", start_at: "2020-01-01T00:00:00Z", end_at: "2099-12-31T23:59:59Z", recurring_schedule: null }),
        rollcall_badge_refresh_config: JSON.stringify({ ttl: { sunday: 0, monday: 7200, tuesday: 7200, wednesday: 7200, thursday: 7200, friday: 7200, saturday: 7200 }, disabled_days: [] }),
    });

    Object.assign(obj.entries, {
        widget_frame_event_max_images: "5",
        android_widget_frame_event_enabled: "true",
        widget_badge_enabled: "true",
        widget_badge_v2: "true",
        widget_stale_state_enabled: "false",
        widget_last_sent_indicator: "false",
        widget_sync_token_reload_mode: "clearTokenNever",
        widget_frame_event: JSON.stringify({
            uid: "midautumn_2026",
            url: "https://i.ibb.co/1Yt1Dzzy/Shin-chan-1.png",
            use_local_time_zone: true,
            placement: "below",
            start_at: "2020-01-01T00:00:00",
            end_at: "2099-12-31T23:59:59"
        }),
        live_activity_onboarding: "true",
        live_activity_onboarding_variant: "friending",
        register_live_activity_push_to_start_token: "true",
        live_activity_remove_stale_start_token: "true",
        notification_preferences_live_activities: "true",
        notification_preferences: "true",
        notification_reply_body_visible: "true",
        prompt_notification_permissions_after_friending: "true",
        activity_bar_enabled: "true",
        journal_activity_bar_enabled: "true",
        journal_settings: JSON.stringify({
            debug_menu_enabled: true,
            focus_animation: false,
            compact_header: true,
            friends_button: false,
            reverse_scroll_direction: false,
            streak_visualization: true,
            streak_visualization_style: "gradient",
            streak_header_minimum_count: 0,
            streak_visualization_minimum_count: 2,
            overlay_indicators: { location: false, music: true, static_content: true, weather: true }
        }),
        qr_code_config: JSON.stringify({ profile_enabled: true, scanning_enabled: true }),
        custom_profile_pics: "true",
        profile_menu_v2_enabled: "true"
    });

    Object.assign(obj.entries, {
        cdn_domain_replacements: JSON.stringify({ "firebasestorage.googleapis.com": "cdn.locketcamera.com" }),
        cdn_domain_replacements_video: "true",
        storage_bucket: "gs://locket-img",
        storage_bucket_video: "gs://locket-video",
        image_cache_max_age_sec: "157680000",
        image_cache_max_size: "400000000",
        history_cache_age_days: "1000",
        user_cache_max_age_sec: "691200",
        friends_cache_max_age_sec: "2592000",
        image_fetch_cache: "true",
        image_cache_use_shared: "true",
        use_doc_dir_for_image_cache: "true",
        efficient_history_cache_invalidation: "true",
        timestamp_based_history_fetches: "true",
        get_latest_moment_v2: "true",
        fetch_users_from_cloud_function: "true",
        refresh_interval: "60",
        firestore_refresh_v2: "true",
        firestore_refresh_v3: "true",
        keychain_access_retries: "true",
        blocked_users_cached_sync_enabled: "true",
        beta_features_enabled: "true",
        join_testflight_enabled: "true",
        safety_center: "true",
        help_center: "true",
        support_v2: "true",
        privacy_choices_setting: "true",
        request_att_permission: "true",
        invite_link_preview_variant: "4",
        share_history_config: JSON.stringify({ prompt_enabled: false, fetching_enabled: true }),
        share_history_prompt_enabled: "false",
        use_thumbnails_for_sharing: "true",
        use_thumbnails_in_timeline: "true",
        persist_onboarding_step: "true",
        onboarding_contact_permission_step: "true",
    });

    Object.assign(obj.entries, {
        overlay_navigator_enabled: "true",
        overlays_v2_config: JSON.stringify({ suggestions_enabled: true }),
        captions_enabled: "true",
        music_caption_enabled: "true",
        music_caption_song_preview_enabled: "true",
        link_caption_enabled: "true",
        link_caption_link_enabled: "true",
        links_enabled: "true",
        link_enabled_mode: "enabled",
        overlays_send_enabled: "true",
        caption_interaction_tips_enabled: "true",
        overlays_config: JSON.stringify({ legacy_captions_enabled: true, send_enabled: true, view_enabled: true }),
        overlay_dynamic_captions: JSON.stringify([
            "standard", "link", "poll", "color_palette", "review", "music", "location",
            "weather", "time", "streak", "star_sign", "party_time", "locket_count",
            "good_morning", "goodnight", "ootd", "miss_you", "custom", "halloween_2026"
        ]),
        overlay_items: JSON.stringify([
            
            {
                section: "🎨 General",
                items: [
                    { overlay_id: "caption:standard", source: "local", caption: { type: "standard" } },
                    { overlay_id: "caption:link", source: "local", caption: { type: "link" } },
                    { overlay_id: "caption:review", source: "local", caption: { type: "review" } },
                    { overlay_id: "caption:poll", source: "local", caption: { type: "poll" } },
                    { overlay_id: "caption:music", source: "local", caption: { type: "music" } },
                    { overlay_id: "caption:location", source: "local", caption: { type: "location" } },
                    { overlay_id: "caption:weather", source: "local", caption: { type: "weather" } },
                    { overlay_id: "caption:time", source: "local", caption: { type: "time" } },
                    { overlay_id: "caption:streak", source: "local", caption: { type: "streak" } },
                    { overlay_id: "caption:star_sign", source: "local", caption: { type: "star_sign" } },
                    { overlay_id: "caption:color_palette", source: "local", caption: { type: "color_palette" } },
                    { overlay_id: "caption:quote", source: "local", caption: { type: "quote" } },
                    { overlay_id: "caption:breaking_news", source: "local", caption: { type: "breaking_news" } },
                    { overlay_id: "caption:locket_count", source: "local", caption: { type: "locket_count" } },
                ]
            },
            {
                section: "🎨 Holiday Caption",
                items: [
                    { overlay_id: "caption:winter_2026", source: "remote", caption: { background: { colors: ["#E8F9FF", "#ADE5F2", "#76CBDD"] }, icon: { type: "sf_symbol", data: "snowflake", color: "#69B9DA" }, max_lines: 1, text: "Xin chào Mùa Đông", localized_text: { en: "Hello Winter", vi: "Xin chào Mùa Đông", vn: "Xin chào Mùa Đông" }, text_color: "#164E63", type: "static_content", effect: "snow", suggested_reactions: ["❄️", "☃️", "🥶", "🤍"] } },
                    { overlay_id: "caption:halloween_2026", source: "remote", caption: { background: { colors: ["#150804", "#C8540D"] }, icon: { type: "image", data: "https://storage.googleapis.com/locket-public/journal_calendar_assets/holiday_indicators/halloween_indicator%403x.png", source: "url" }, max_lines: 1, text: "Halloween", localized_text: { en: "Halloween", vn: "Halloween" }, text_color: "#FFB182", type: "static_content" } },
                    { overlay_id: "caption:autumn_2026", source: "remote", caption: { background: { colors: ["#FFE0A0", "#F6A53A"] }, icon: { data: "🍂", type: "emoji" }, max_lines: 1, text: "Xin chào Mùa Thu", localized_text: { en: "Xin chào Mùa Thu", vn: "Xin chào Mùa Thu" }, text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:christmas_eve_2026", source: "remote", caption: { background: { colors: ["#2FA85F", "#176B3A"] }, icon: { data: "🕯️", type: "emoji" }, max_lines: 1, text: "Giáng sinh an lành", localized_text: { en: "Giáng sinh an lành", vn: "Giáng sinh an lành" }, text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:christmas_day_2026", source: "remote", caption: { background: { colors: ["#E53935", "#A81818"] }, icon: { data: "🎄", type: "emoji" }, max_lines: 1, text: "Giáng sinh an lành", localized_text: { en: "Giáng sinh an lành", vn: "Giáng sinh an lành" }, text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:new_years_eve_2026", source: "remote", caption: { background: { colors: ["#FFC64B", "#FFEDBF"] }, icon: { data: "🥂", type: "emoji" }, max_lines: 1, text: "Xin chào 2027!", localized_text: { en: "Xin chào 2027!", vn: "Xin chào 2027!" }, text_color: "#643F00", type: "static_content" } },
                    { overlay_id: "caption:new_years_day_2027", source: "remote", caption: { background: { colors: ["#3B00EC", "#823FFF"] }, icon: { data: "💫", type: "emoji" }, max_lines: 1, text: "Xin chào 2027!", localized_text: { en: "Xin chào 2027!", vn: "Xin chào 2027!" }, text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:new_years_day_2027_alternate", source: "remote", caption: { background: { colors: ["#FF0062", "#FF783F"] }, max_lines: 1, text: "2027", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:no_memory", source: "remote", caption: { background: { image: { type: "image", data: "https://public.locketcamera.com/locket-public/overlays/forgotten_island/forgotten_island_bg.png", source: "url" }, colors: ["#1A1A2E", "#16213E"] }, max_lines: 1, text: "NO MEMORY LEFT BEHIND", text_color: "#FFFFFFE6", type: "static_content" } },
                ]
            },
            {
                section: "🎨 Decorative by Locket",
                items: [
                    { overlay_id: "caption:toi_nho_em", source: "remote", caption: { background: { colors: ["#FFFFFF", "#6D9EEB"] }, max_lines: 1, text: "보고 싶어 🥺", text_color: "#000000E6", type: "static_content" } },
                    { overlay_id: "caption:party_time", source: "remote", caption: { background: { colors: ["#5EFFF5", "#FCFF57"] }, icon: { data: "🪩", type: "emoji" }, max_lines: 1, text: "Party Time!", text_color: "#000000E6", type: "static_content" } },
                    { overlay_id: "caption:good_morning", source: "remote", daily_start_hour: 5, daily_end_hour: 10, caption: { background: { colors: ["#EF7402", "#EABF0F"] }, icon: { data: "☀️", type: "emoji" }, max_lines: 1, text: "Good morning", text_color: "#FFFFFFE5", type: "static_content" } },
                    { overlay_id: "caption:goodnight", source: "remote", daily_start_hour: 19.5, daily_end_hour: 24, caption: { background: { colors: ["#370C6F", "#575CD4"] }, icon: { data: "🌙", type: "emoji" }, max_lines: 1, text: "Goodnight", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:miss_you", source: "remote", caption: { background: { colors: ["#EC0C00", "#FF493F"] }, icon: { data: "🥰", type: "emoji" }, max_lines: 1, text: "Miss you", text_color: "#FFFFFFDB", type: "static_content" } },
                    { overlay_id: "caption:ootd", source: "remote", caption: { background: { colors: ["#FFFFFF", "#DBDBDB"] }, icon: { data: "🕶", type: "emoji" }, max_lines: 1, text: "OOTD", text_color: "#101010E6", type: "static_content" } },
                ]
            },
            {
                section: "❄️ Mùa Đông & Tuyết Rơi",
                items: [
                    {"overlay_id":"caption:cc_winter_01","source":"remote","caption":{"type":"static_content","text":"Lạnh quá, cần một cái ôm","text_color":"#FFFFFF","max_lines":1,"effect":"snow","suggested_reactions":["🥶","❄️","🫶","☕"],"background":{"colors":["#1D4ED8","#0F172A"]},"icon":{"type":"emoji","data":"🥶"}},"sort_order":1},
                    {"overlay_id":"caption:cc_winter_02","source":"remote","caption":{"type":"static_content","text":"Trời lạnh mà tim vẫn ấm","text_color":"#FFFFFF","max_lines":1,"effect":"snow","suggested_reactions":["🥶","❄️","🫶","☕"],"background":{"colors":["#7DD3FC","#0369A1"]},"icon":{"type":"emoji","data":"🫶"}},"sort_order":2},
                    {"overlay_id":"caption:cc_winter_03","source":"remote","caption":{"type":"static_content","text":"Mùa đông này có ai chưa","text_color":"#0C4A6E","max_lines":1,"effect":"snow","suggested_reactions":["🥶","❄️","🫶","☕"],"background":{"colors":["#E0F2FE","#93C5FD"]},"icon":{"type":"emoji","data":"❄️"}},"sort_order":3},
                    {"overlay_id":"caption:cc_winter_04","source":"remote","caption":{"type":"static_content","text":"Chăn ấm nệm êm, khỏi dậy","text_color":"#E0E7FF","max_lines":1,"effect":"snow","suggested_reactions":["🥶","❄️","🫶","☕"],"background":{"colors":["#312E81","#1E1B4B"]},"icon":{"type":"emoji","data":"🛌"}},"sort_order":4},
                    {"overlay_id":"caption:cc_winter_05","source":"remote","caption":{"type":"static_content","text":"Cốc cacao nóng cứu cả ngày","text_color":"#FFFFFF","max_lines":1,"effect":"snow","suggested_reactions":["🥶","❄️","🫶","☕"],"background":{"colors":["#1D4ED8","#0F172A"]},"icon":{"type":"emoji","data":"☕"}},"sort_order":5},
                    {"overlay_id":"caption:cc_winter_06","source":"remote","caption":{"type":"static_content","text":"Gió mùa về, nhớ ai đó","text_color":"#FFFFFF","max_lines":1,"effect":"snow","suggested_reactions":["🥶","❄️","🫶","☕"],"background":{"colors":["#7DD3FC","#0369A1"]},"icon":{"type":"emoji","data":"🌬️"}},"sort_order":6},
                    {"overlay_id":"caption:cc_winter_07","source":"remote","caption":{"type":"static_content","text":"Lạnh tới mức lười rep tin","text_color":"#0C4A6E","max_lines":1,"effect":"snow","suggested_reactions":["🥶","❄️","🫶","☕"],"background":{"colors":["#E0F2FE","#93C5FD"]},"icon":{"type":"emoji","data":"🧣"}},"sort_order":7},
                    {"overlay_id":"caption:cc_winter_08","source":"remote","caption":{"type":"static_content","text":"Muốn ngủ đông tới Tết","text_color":"#E0E7FF","max_lines":1,"effect":"snow","suggested_reactions":["🥶","❄️","🫶","☕"],"background":{"colors":["#312E81","#1E1B4B"]},"icon":{"type":"emoji","data":"🐻"}},"sort_order":8},
                    {"overlay_id":"caption:cc_winter_09","source":"remote","caption":{"type":"static_content","text":"Tay lạnh, ai nắm giùm","text_color":"#FFFFFF","max_lines":1,"effect":"snow","suggested_reactions":["🥶","❄️","🫶","☕"],"background":{"colors":["#1D4ED8","#0F172A"]},"icon":{"type":"emoji","data":"🤲"}},"sort_order":9},
                    {"overlay_id":"caption:cc_winter_10","source":"remote","caption":{"type":"static_content","text":"Đông này mặc ấm nha","text_color":"#FFFFFF","max_lines":1,"effect":"snow","suggested_reactions":["🥶","❄️","🫶","☕"],"background":{"colors":["#7DD3FC","#0369A1"]},"icon":{"type":"emoji","data":"🧥"}},"sort_order":10},
                    {"overlay_id":"caption:cc_winter_11","source":"remote","caption":{"type":"static_content","text":"Một mình nghe mưa phùn","text_color":"#0C4A6E","max_lines":1,"effect":"snow","suggested_reactions":["🥶","❄️","🫶","☕"],"background":{"colors":["#E0F2FE","#93C5FD"]},"icon":{"type":"emoji","data":"🌧️"}},"sort_order":11},
                    {"overlay_id":"caption:cc_winter_12","source":"remote","caption":{"type":"static_content","text":"Ra đường 5 lớp áo","text_color":"#E0E7FF","max_lines":1,"effect":"snow","suggested_reactions":["🥶","❄️","🫶","☕"],"background":{"colors":["#312E81","#1E1B4B"]},"icon":{"type":"emoji","data":"🧤"}},"sort_order":12},
                    {"overlay_id":"caption:cc_winter_13","source":"remote","caption":{"type":"static_content","text":"Mùa đông không lạnh vì có bạn","text_color":"#FFFFFF","max_lines":1,"effect":"snow","suggested_reactions":["🥶","❄️","🫶","☕"],"background":{"colors":["#1D4ED8","#0F172A"]},"icon":{"type":"emoji","data":"💙"}},"sort_order":13},
                    {"overlay_id":"caption:cc_winter_14","source":"remote","caption":{"type":"static_content","text":"Trà sữa nóng ít đường","text_color":"#FFFFFF","max_lines":1,"effect":"snow","suggested_reactions":["🥶","❄️","🫶","☕"],"background":{"colors":["#7DD3FC","#0369A1"]},"icon":{"type":"emoji","data":"🧋"}},"sort_order":14},
                ]
            },
            {
                section: "🎄 Noel & Năm Mới 2027",
                items: [
                    {"overlay_id":"caption:cc_xmas_01","source":"remote","caption":{"type":"static_content","text":"Ông già Noel ơi, quà đâu","text_color":"#FFFFFF","max_lines":1,"effect":"snow","suggested_reactions":["🎄","🎁","🥂","✨"],"background":{"colors":["#E53935","#A81818"]},"icon":{"type":"emoji","data":"🎅"}},"sort_order":15},
                    {"overlay_id":"caption:cc_xmas_02","source":"remote","caption":{"type":"static_content","text":"Noel này đi chơi với ai","text_color":"#FFFFFF","max_lines":1,"effect":"snow","suggested_reactions":["🎄","🎁","🥂","✨"],"background":{"colors":["#2FA85F","#176B3A"]},"icon":{"type":"emoji","data":"🎄"}},"sort_order":16},
                    {"overlay_id":"caption:cc_xmas_03","source":"remote","caption":{"type":"static_content","text":"Merry Christmas từ mình nè","text_color":"#5B3A00","max_lines":1,"effect":"snow","suggested_reactions":["🎄","🎁","🥂","✨"],"background":{"colors":["#FFC64B","#FFEDBF"]},"icon":{"type":"emoji","data":"🎁"}},"sort_order":17},
                    {"overlay_id":"caption:cc_xmas_04","source":"remote","caption":{"type":"static_content","text":"Đêm Giáng Sinh lung linh","text_color":"#FFFFFF","max_lines":1,"effect":"snow","suggested_reactions":["🎄","🎁","🥂","✨"],"background":{"colors":["#3B00EC","#823FFF"]},"icon":{"type":"emoji","data":"✨"}},"sort_order":18},
                    {"overlay_id":"caption:cc_xmas_05","source":"remote","caption":{"type":"static_content","text":"Ước gì Noel có người yêu","text_color":"#FFFFFF","max_lines":1,"effect":"snow","suggested_reactions":["🎄","🎁","🥂","✨"],"background":{"colors":["#E53935","#A81818"]},"icon":{"type":"emoji","data":"🥺"}},"sort_order":19},
                    {"overlay_id":"caption:cc_xmas_06","source":"remote","caption":{"type":"static_content","text":"Mặc đồ đỏ đi chụp Noel","text_color":"#FFFFFF","max_lines":1,"effect":"snow","suggested_reactions":["🎄","🎁","🥂","✨"],"background":{"colors":["#2FA85F","#176B3A"]},"icon":{"type":"emoji","data":"❤️"}},"sort_order":20},
                    {"overlay_id":"caption:cc_xmas_07","source":"remote","caption":{"type":"static_content","text":"Đếm ngược tới 2027","text_color":"#5B3A00","max_lines":1,"effect":"snow","suggested_reactions":["🎄","🎁","🥂","✨"],"background":{"colors":["#FFC64B","#FFEDBF"]},"icon":{"type":"emoji","data":"⏳"}},"sort_order":21},
                    {"overlay_id":"caption:cc_xmas_08","source":"remote","caption":{"type":"static_content","text":"2026 ơi, cảm ơn nha","text_color":"#FFFFFF","max_lines":1,"effect":"snow","suggested_reactions":["🎄","🎁","🥂","✨"],"background":{"colors":["#3B00EC","#823FFF"]},"icon":{"type":"emoji","data":"🙏"}},"sort_order":22},
                    {"overlay_id":"caption:cc_xmas_09","source":"remote","caption":{"type":"static_content","text":"Năm mới, phiên bản mới của mình","text_color":"#FFFFFF","max_lines":1,"effect":"snow","suggested_reactions":["🎄","🎁","🥂","✨"],"background":{"colors":["#E53935","#A81818"]},"icon":{"type":"emoji","data":"🆕"}},"sort_order":23},
                    {"overlay_id":"caption:cc_xmas_10","source":"remote","caption":{"type":"static_content","text":"Chúc mừng năm mới 2027","text_color":"#FFFFFF","max_lines":1,"effect":"snow","suggested_reactions":["🎄","🎁","🥂","✨"],"background":{"colors":["#2FA85F","#176B3A"]},"icon":{"type":"emoji","data":"🥂"}},"sort_order":24},
                    {"overlay_id":"caption:cc_xmas_11","source":"remote","caption":{"type":"static_content","text":"Countdown cùng hội bạn thân","text_color":"#5B3A00","max_lines":1,"effect":"snow","suggested_reactions":["🎄","🎁","🥂","✨"],"background":{"colors":["#FFC64B","#FFEDBF"]},"icon":{"type":"emoji","data":"🎆"}},"sort_order":25},
                    {"overlay_id":"caption:cc_xmas_12","source":"remote","caption":{"type":"static_content","text":"Mục tiêu 2027: giàu và vui","text_color":"#FFFFFF","max_lines":1,"effect":"snow","suggested_reactions":["🎄","🎁","🥂","✨"],"background":{"colors":["#3B00EC","#823FFF"]},"icon":{"type":"emoji","data":"💰"}},"sort_order":26},
                    {"overlay_id":"caption:cc_xmas_13","source":"remote","caption":{"type":"static_content","text":"Năm mới bớt overthinking","text_color":"#FFFFFF","max_lines":1,"effect":"snow","suggested_reactions":["🎄","🎁","🥂","✨"],"background":{"colors":["#E53935","#A81818"]},"icon":{"type":"emoji","data":"🧘"}},"sort_order":27},
                    {"overlay_id":"caption:cc_xmas_14","source":"remote","caption":{"type":"static_content","text":"Pháo hoa đẹp nhưng bạn đẹp hơn","text_color":"#FFFFFF","max_lines":1,"effect":"snow","suggested_reactions":["🎄","🎁","🥂","✨"],"background":{"colors":["#2FA85F","#176B3A"]},"icon":{"type":"emoji","data":"🎇"}},"sort_order":28},
                ]
            },
            {
                section: "🧧 Tết Đinh Mùi 2027",
                items: [
                    {"overlay_id":"caption:cc_tet_01","source":"remote","caption":{"type":"static_content","text":"Chúc mừng năm mới Đinh Mùi","text_color":"#FFE08A","max_lines":1,"suggested_reactions":["🧧","🌼","🐐","🎉"],"background":{"colors":["#D7192B","#8A0B17"]},"icon":{"type":"emoji","data":"🐐"}},"sort_order":29},
                    {"overlay_id":"caption:cc_tet_02","source":"remote","caption":{"type":"static_content","text":"An khang thịnh vượng","text_color":"#7A1E00","max_lines":1,"suggested_reactions":["🧧","🌼","🐐","🎉"],"background":{"colors":["#FFD23F","#F39C12"]},"icon":{"type":"emoji","data":"🧧"}},"sort_order":30},
                    {"overlay_id":"caption:cc_tet_03","source":"remote","caption":{"type":"static_content","text":"Lì xì đâu, đưa đây","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["🧧","🌼","🐐","🎉"],"background":{"colors":["#C8102E","#FF6B3D"]},"icon":{"type":"emoji","data":"💸"}},"sort_order":31},
                    {"overlay_id":"caption:cc_tet_04","source":"remote","caption":{"type":"static_content","text":"Tết này về nhà thôi","text_color":"#B3131B","max_lines":1,"suggested_reactions":["🧧","🌼","🐐","🎉"],"background":{"colors":["#FFF1D6","#FFD9A0"]},"icon":{"type":"emoji","data":"🏡"}},"sort_order":32},
                    {"overlay_id":"caption:cc_tet_05","source":"remote","caption":{"type":"static_content","text":"Áo dài du xuân","text_color":"#FFE08A","max_lines":1,"suggested_reactions":["🧧","🌼","🐐","🎉"],"background":{"colors":["#D7192B","#8A0B17"]},"icon":{"type":"emoji","data":"👘"}},"sort_order":33},
                    {"overlay_id":"caption:cc_tet_06","source":"remote","caption":{"type":"static_content","text":"Vạn sự như ý","text_color":"#7A1E00","max_lines":1,"suggested_reactions":["🧧","🌼","🐐","🎉"],"background":{"colors":["#FFD23F","#F39C12"]},"icon":{"type":"emoji","data":"🌼"}},"sort_order":34},
                    {"overlay_id":"caption:cc_tet_07","source":"remote","caption":{"type":"static_content","text":"Tiền vào như nước","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["🧧","🌼","🐐","🎉"],"background":{"colors":["#C8102E","#FF6B3D"]},"icon":{"type":"emoji","data":"💰"}},"sort_order":35},
                    {"overlay_id":"caption:cc_tet_08","source":"remote","caption":{"type":"static_content","text":"Ăn Tết xong tăng 3 ký","text_color":"#B3131B","max_lines":1,"suggested_reactions":["🧧","🌼","🐐","🎉"],"background":{"colors":["#FFF1D6","#FFD9A0"]},"icon":{"type":"emoji","data":"🍖"}},"sort_order":36},
                    {"overlay_id":"caption:cc_tet_09","source":"remote","caption":{"type":"static_content","text":"Bánh chưng xanh, câu đối đỏ","text_color":"#FFE08A","max_lines":1,"suggested_reactions":["🧧","🌼","🐐","🎉"],"background":{"colors":["#D7192B","#8A0B17"]},"icon":{"type":"emoji","data":"🎋"}},"sort_order":37},
                    {"overlay_id":"caption:cc_tet_10","source":"remote","caption":{"type":"static_content","text":"Năm nay có người yêu chưa con","text_color":"#7A1E00","max_lines":1,"suggested_reactions":["🧧","🌼","🐐","🎉"],"background":{"colors":["#FFD23F","#F39C12"]},"icon":{"type":"emoji","data":"😅"}},"sort_order":38},
                    {"overlay_id":"caption:cc_tet_11","source":"remote","caption":{"type":"static_content","text":"Đi chúc Tết họ hàng","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["🧧","🌼","🐐","🎉"],"background":{"colors":["#C8102E","#FF6B3D"]},"icon":{"type":"emoji","data":"🙇"}},"sort_order":39},
                    {"overlay_id":"caption:cc_tet_12","source":"remote","caption":{"type":"static_content","text":"Hoa mai nở rồi nè","text_color":"#B3131B","max_lines":1,"suggested_reactions":["🧧","🌼","🐐","🎉"],"background":{"colors":["#FFF1D6","#FFD9A0"]},"icon":{"type":"emoji","data":"🌼"}},"sort_order":40},
                    {"overlay_id":"caption:cc_tet_13","source":"remote","caption":{"type":"static_content","text":"Năm Mùi, mọi việc suôn sẻ","text_color":"#FFE08A","max_lines":1,"suggested_reactions":["🧧","🌼","🐐","🎉"],"background":{"colors":["#D7192B","#8A0B17"]},"icon":{"type":"emoji","data":"🐑"}},"sort_order":41},
                    {"overlay_id":"caption:cc_tet_14","source":"remote","caption":{"type":"static_content","text":"Xông đất nhà ai đây","text_color":"#7A1E00","max_lines":1,"suggested_reactions":["🧧","🌼","🐐","🎉"],"background":{"colors":["#FFD23F","#F39C12"]},"icon":{"type":"emoji","data":"🚪"}},"sort_order":42},
                    {"overlay_id":"caption:cc_tet_15","source":"remote","caption":{"type":"static_content","text":"Mùng 1 Tết đẹp như mơ","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["🧧","🌼","🐐","🎉"],"background":{"colors":["#C8102E","#FF6B3D"]},"icon":{"type":"emoji","data":"🌸"}},"sort_order":43},
                    {"overlay_id":"caption:cc_tet_16","source":"remote","caption":{"type":"static_content","text":"Tết đến, deadline đi","text_color":"#B3131B","max_lines":1,"suggested_reactions":["🧧","🌼","🐐","🎉"],"background":{"colors":["#FFF1D6","#FFD9A0"]},"icon":{"type":"emoji","data":"🎉"}},"sort_order":44},
                ]
            },
            {
                section: "💕 Tình Yêu & Thả Thính",
                items: [
                    {"overlay_id":"caption:cc_love_01","source":"remote","caption":{"type":"static_content","text":"Nhớ ai đó nhiều lắm","text_color":"#8C1938","max_lines":1,"suggested_reactions":["💗","🥰","🫶","😳"],"background":{"colors":["#FF6B81","#FFB3C6"]},"icon":{"type":"emoji","data":"🥺"}},"sort_order":45},
                    {"overlay_id":"caption:cc_love_02","source":"remote","caption":{"type":"static_content","text":"Đang yêu nên đẹp","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["💗","🥰","🫶","😳"],"background":{"colors":["#F8BBD0","#E91E63"]},"icon":{"type":"emoji","data":"💗"}},"sort_order":46},
                    {"overlay_id":"caption:cc_love_03","source":"remote","caption":{"type":"static_content","text":"Crush rep tin nhắn rồi","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["💗","🥰","🫶","😳"],"background":{"colors":["#FF4D7E","#FF9DBB"]},"icon":{"type":"emoji","data":"😳"}},"sort_order":47},
                    {"overlay_id":"caption:cc_love_04","source":"remote","caption":{"type":"static_content","text":"Anh là ngoại lệ của em","text_color":"#C2185B","max_lines":1,"suggested_reactions":["💗","🥰","🫶","😳"],"background":{"colors":["#FFF0F5","#FFC1D9"]},"icon":{"type":"emoji","data":"🫶"}},"sort_order":48},
                    {"overlay_id":"caption:cc_love_05","source":"remote","caption":{"type":"static_content","text":"Ai đó đang được nhớ","text_color":"#8C1938","max_lines":1,"suggested_reactions":["💗","🥰","🫶","😳"],"background":{"colors":["#FF6B81","#FFB3C6"]},"icon":{"type":"emoji","data":"💭"}},"sort_order":49},
                    {"overlay_id":"caption:cc_love_06","source":"remote","caption":{"type":"static_content","text":"Thương thì nói, ngại gì","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["💗","🥰","🫶","😳"],"background":{"colors":["#F8BBD0","#E91E63"]},"icon":{"type":"emoji","data":"💌"}},"sort_order":50},
                    {"overlay_id":"caption:cc_love_07","source":"remote","caption":{"type":"static_content","text":"Có người yêu là thấy đủ","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["💗","🥰","🫶","😳"],"background":{"colors":["#FF4D7E","#FF9DBB"]},"icon":{"type":"emoji","data":"🥰"}},"sort_order":51},
                    {"overlay_id":"caption:cc_love_08","source":"remote","caption":{"type":"static_content","text":"Cười vì một người","text_color":"#C2185B","max_lines":1,"suggested_reactions":["💗","🥰","🫶","😳"],"background":{"colors":["#FFF0F5","#FFC1D9"]},"icon":{"type":"emoji","data":"😊"}},"sort_order":52},
                    {"overlay_id":"caption:cc_love_09","source":"remote","caption":{"type":"static_content","text":"Gửi người thương","text_color":"#8C1938","max_lines":1,"suggested_reactions":["💗","🥰","🫶","😳"],"background":{"colors":["#FF6B81","#FFB3C6"]},"icon":{"type":"emoji","data":"💕"}},"sort_order":53},
                    {"overlay_id":"caption:cc_love_10","source":"remote","caption":{"type":"static_content","text":"Hẹn hò cuối tuần","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["💗","🥰","🫶","😳"],"background":{"colors":["#F8BBD0","#E91E63"]},"icon":{"type":"emoji","data":"🍿"}},"sort_order":54},
                    {"overlay_id":"caption:cc_love_11","source":"remote","caption":{"type":"static_content","text":"Tim rung rinh rồi nè","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["💗","🥰","🫶","😳"],"background":{"colors":["#FF4D7E","#FF9DBB"]},"icon":{"type":"emoji","data":"💓"}},"sort_order":55},
                    {"overlay_id":"caption:cc_love_12","source":"remote","caption":{"type":"static_content","text":"Nắm tay đi hết năm nay","text_color":"#C2185B","max_lines":1,"suggested_reactions":["💗","🥰","🫶","😳"],"background":{"colors":["#FFF0F5","#FFC1D9"]},"icon":{"type":"emoji","data":"🤝"}},"sort_order":56},
                    {"overlay_id":"caption:cc_love_13","source":"remote","caption":{"type":"static_content","text":"Đố biết ai đang nhớ bạn","text_color":"#8C1938","max_lines":1,"suggested_reactions":["💗","🥰","🫶","😳"],"background":{"colors":["#FF6B81","#FFB3C6"]},"icon":{"type":"emoji","data":"🙈"}},"sort_order":57},
                    {"overlay_id":"caption:cc_love_14","source":"remote","caption":{"type":"static_content","text":"Ship tụi mình đi","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["💗","🥰","🫶","😳"],"background":{"colors":["#F8BBD0","#E91E63"]},"icon":{"type":"emoji","data":"🚢"}},"sort_order":58},
                    {"overlay_id":"caption:cc_love_15","source":"remote","caption":{"type":"static_content","text":"Mặt trời của em","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["💗","🥰","🫶","😳"],"background":{"colors":["#FF4D7E","#FF9DBB"]},"icon":{"type":"emoji","data":"☀️"}},"sort_order":59},
                    {"overlay_id":"caption:cc_love_16","source":"remote","caption":{"type":"static_content","text":"Thả thính nhẹ thôi","text_color":"#C2185B","max_lines":1,"suggested_reactions":["💗","🥰","🫶","😳"],"background":{"colors":["#FFF0F5","#FFC1D9"]},"icon":{"type":"emoji","data":"🎣"}},"sort_order":60},
                    {"overlay_id":"caption:cc_love_17","source":"remote","caption":{"type":"static_content","text":"Một ngày không gặp như ba thu","text_color":"#8C1938","max_lines":1,"suggested_reactions":["💗","🥰","🫶","😳"],"background":{"colors":["#FF6B81","#FFB3C6"]},"icon":{"type":"emoji","data":"🍂"}},"sort_order":61},
                    {"overlay_id":"caption:cc_love_18","source":"remote","caption":{"type":"static_content","text":"Em xinh, em có quyền","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["💗","🥰","🫶","😳"],"background":{"colors":["#F8BBD0","#E91E63"]},"icon":{"type":"emoji","data":"🎀"}},"sort_order":62},
                    {"overlay_id":"caption:cc_love_19","source":"remote","caption":{"type":"static_content","text":"Thính này dính không","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["💗","🥰","🫶","😳"],"background":{"colors":["#FF4D7E","#FF9DBB"]},"icon":{"type":"emoji","data":"💘"}},"sort_order":63},
                    {"overlay_id":"caption:cc_love_20","source":"remote","caption":{"type":"static_content","text":"Yêu bản thân trước đã","text_color":"#C2185B","max_lines":1,"suggested_reactions":["💗","🥰","🫶","😳"],"background":{"colors":["#FFF0F5","#FFC1D9"]},"icon":{"type":"emoji","data":"🌷"}},"sort_order":64},
                    {"overlay_id":"caption:cc_love_21","source":"remote","caption":{"type":"static_content","text":"Chill cùng người thương","text_color":"#8C1938","max_lines":1,"suggested_reactions":["💗","🥰","🫶","😳"],"background":{"colors":["#FF6B81","#FFB3C6"]},"icon":{"type":"emoji","data":"🌙"}},"sort_order":65},
                    {"overlay_id":"caption:cc_love_22","source":"remote","caption":{"type":"static_content","text":"Bạn là điều tuyệt nhất hôm nay","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["💗","🥰","🫶","😳"],"background":{"colors":["#F8BBD0","#E91E63"]},"icon":{"type":"emoji","data":"⭐"}},"sort_order":66},
                ]
            },
            {
                section: "💅 Gen Z & Tự Tin",
                items: [
                    {"overlay_id":"caption:cc_genz_01","source":"remote","caption":{"type":"static_content","text":"Đẹp là có quyền","text_color":"#F9FAFB","max_lines":1,"suggested_reactions":["💅","✨","😎","🔥"],"background":{"colors":["#111827","#4B5563"]},"icon":{"type":"emoji","data":"💅"}},"sort_order":67},
                    {"overlay_id":"caption:cc_genz_02","source":"remote","caption":{"type":"static_content","text":"Main character hôm nay","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["💅","✨","😎","🔥"],"background":{"colors":["#A855F7","#EC4899"]},"icon":{"type":"emoji","data":"🎬"}},"sort_order":68},
                    {"overlay_id":"caption:cc_genz_03","source":"remote","caption":{"type":"static_content","text":"Slay nhẹ một cái","text_color":"#3B2500","max_lines":1,"suggested_reactions":["💅","✨","😎","🔥"],"background":{"colors":["#FDE68A","#F59E0B"]},"icon":{"type":"emoji","data":"✨"}},"sort_order":69},
                    {"overlay_id":"caption:cc_genz_04","source":"remote","caption":{"type":"static_content","text":"Vibe này ai chịu nổi","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["💅","✨","😎","🔥"],"background":{"colors":["#06B6D4","#3B82F6"]},"icon":{"type":"emoji","data":"😎"}},"sort_order":70},
                    {"overlay_id":"caption:cc_genz_05","source":"remote","caption":{"type":"static_content","text":"Không phải gu, lướt","text_color":"#F9FAFB","max_lines":1,"suggested_reactions":["💅","✨","😎","🔥"],"background":{"colors":["#111827","#4B5563"]},"icon":{"type":"emoji","data":"🙅"}},"sort_order":71},
                    {"overlay_id":"caption:cc_genz_06","source":"remote","caption":{"type":"static_content","text":"Tự tin là đẹp nhất","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["💅","✨","😎","🔥"],"background":{"colors":["#A855F7","#EC4899"]},"icon":{"type":"emoji","data":"🌟"}},"sort_order":72},
                    {"overlay_id":"caption:cc_genz_07","source":"remote","caption":{"type":"static_content","text":"Outfit hôm nay 10 điểm","text_color":"#3B2500","max_lines":1,"suggested_reactions":["💅","✨","😎","🔥"],"background":{"colors":["#FDE68A","#F59E0B"]},"icon":{"type":"emoji","data":"👟"}},"sort_order":73},
                    {"overlay_id":"caption:cc_genz_08","source":"remote","caption":{"type":"static_content","text":"Đi đâu cũng toả sáng","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["💅","✨","😎","🔥"],"background":{"colors":["#06B6D4","#3B82F6"]},"icon":{"type":"emoji","data":"💡"}},"sort_order":74},
                    {"overlay_id":"caption:cc_genz_09","source":"remote","caption":{"type":"static_content","text":"Chụp là phải đẹp","text_color":"#F9FAFB","max_lines":1,"suggested_reactions":["💅","✨","😎","🔥"],"background":{"colors":["#111827","#4B5563"]},"icon":{"type":"emoji","data":"📸"}},"sort_order":75},
                    {"overlay_id":"caption:cc_genz_10","source":"remote","caption":{"type":"static_content","text":"Ít nói nhưng nhiều ảnh","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["💅","✨","😎","🔥"],"background":{"colors":["#A855F7","#EC4899"]},"icon":{"type":"emoji","data":"🤳"}},"sort_order":76},
                    {"overlay_id":"caption:cc_genz_11","source":"remote","caption":{"type":"static_content","text":"Sống chill, không drama","text_color":"#3B2500","max_lines":1,"suggested_reactions":["💅","✨","😎","🔥"],"background":{"colors":["#FDE68A","#F59E0B"]},"icon":{"type":"emoji","data":"🧊"}},"sort_order":77},
                    {"overlay_id":"caption:cc_genz_12","source":"remote","caption":{"type":"static_content","text":"Chất như nước cất","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["💅","✨","😎","🔥"],"background":{"colors":["#06B6D4","#3B82F6"]},"icon":{"type":"emoji","data":"💧"}},"sort_order":78},
                    {"overlay_id":"caption:cc_genz_13","source":"remote","caption":{"type":"static_content","text":"Hôm nay xinh xỉu","text_color":"#F9FAFB","max_lines":1,"suggested_reactions":["💅","✨","😎","🔥"],"background":{"colors":["#111827","#4B5563"]},"icon":{"type":"emoji","data":"😵‍💫"}},"sort_order":79},
                    {"overlay_id":"caption:cc_genz_14","source":"remote","caption":{"type":"static_content","text":"Năng lượng tích cực 100%","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["💅","✨","😎","🔥"],"background":{"colors":["#A855F7","#EC4899"]},"icon":{"type":"emoji","data":"🔋"}},"sort_order":80},
                    {"overlay_id":"caption:cc_genz_15","source":"remote","caption":{"type":"static_content","text":"Có gì đâu mà ngại","text_color":"#3B2500","max_lines":1,"suggested_reactions":["💅","✨","😎","🔥"],"background":{"colors":["#FDE68A","#F59E0B"]},"icon":{"type":"emoji","data":"🤷"}},"sort_order":81},
                    {"overlay_id":"caption:cc_genz_16","source":"remote","caption":{"type":"static_content","text":"Gu này hiếm lắm","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["💅","✨","😎","🔥"],"background":{"colors":["#06B6D4","#3B82F6"]},"icon":{"type":"emoji","data":"💎"}},"sort_order":82},
                    {"overlay_id":"caption:cc_genz_17","source":"remote","caption":{"type":"static_content","text":"Cool ngầm","text_color":"#F9FAFB","max_lines":1,"suggested_reactions":["💅","✨","😎","🔥"],"background":{"colors":["#111827","#4B5563"]},"icon":{"type":"emoji","data":"🕶️"}},"sort_order":83},
                    {"overlay_id":"caption:cc_genz_18","source":"remote","caption":{"type":"static_content","text":"Bận tỏa sáng, đừng làm phiền","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["💅","✨","😎","🔥"],"background":{"colors":["#A855F7","#EC4899"]},"icon":{"type":"emoji","data":"🌈"}},"sort_order":84},
                    {"overlay_id":"caption:cc_genz_19","source":"remote","caption":{"type":"static_content","text":"Đỉnh của chóp","text_color":"#3B2500","max_lines":1,"suggested_reactions":["💅","✨","😎","🔥"],"background":{"colors":["#FDE68A","#F59E0B"]},"icon":{"type":"emoji","data":"🏔️"}},"sort_order":85},
                    {"overlay_id":"caption:cc_genz_20","source":"remote","caption":{"type":"static_content","text":"Mood: sang chảnh","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["💅","✨","😎","🔥"],"background":{"colors":["#06B6D4","#3B82F6"]},"icon":{"type":"emoji","data":"👑"}},"sort_order":86},
                    {"overlay_id":"caption:cc_genz_21","source":"remote","caption":{"type":"static_content","text":"Đẹp trai có gì sai","text_color":"#F9FAFB","max_lines":1,"suggested_reactions":["💅","✨","😎","🔥"],"background":{"colors":["#111827","#4B5563"]},"icon":{"type":"emoji","data":"😏"}},"sort_order":87},
                    {"overlay_id":"caption:cc_genz_22","source":"remote","caption":{"type":"static_content","text":"Xinh gái ấn phím 1","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["💅","✨","😎","🔥"],"background":{"colors":["#A855F7","#EC4899"]},"icon":{"type":"emoji","data":"1️⃣"}},"sort_order":88},
                ]
            },
            {
                section: "🤡 Meme & Hài Hước",
                items: [
                    {"overlay_id":"caption:cc_meme_01","source":"remote","caption":{"type":"static_content","text":"Ai cho tôi đi học vậy","text_color":"#1F1300","max_lines":1,"suggested_reactions":["🤣","🤡","💀","😭"],"background":{"colors":["#FACC15","#FB923C"]},"icon":{"type":"emoji","data":"🤡"}},"sort_order":89},
                    {"overlay_id":"caption:cc_meme_02","source":"remote","caption":{"type":"static_content","text":"Não đang tải, vui lòng đợi","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["🤣","🤡","💀","😭"],"background":{"colors":["#22C55E","#15803D"]},"icon":{"type":"emoji","data":"⏳"}},"sort_order":90},
                    {"overlay_id":"caption:cc_meme_03","source":"remote","caption":{"type":"static_content","text":"Tôi ổn, chỉ hơi mệt thôi","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["🤣","🤡","💀","😭"],"background":{"colors":["#F472B6","#8B5CF6"]},"icon":{"type":"emoji","data":"🙂"}},"sort_order":91},
                    {"overlay_id":"caption:cc_meme_04","source":"remote","caption":{"type":"static_content","text":"Ăn gì giờ, khó quá","text_color":"#0F172A","max_lines":1,"suggested_reactions":["🤣","🤡","💀","😭"],"background":{"colors":["#F1F5F9","#CBD5E1"]},"icon":{"type":"emoji","data":"🤔"}},"sort_order":92},
                    {"overlay_id":"caption:cc_meme_05","source":"remote","caption":{"type":"static_content","text":"Ngủ 12 tiếng vẫn buồn ngủ","text_color":"#1F1300","max_lines":1,"suggested_reactions":["🤣","🤡","💀","😭"],"background":{"colors":["#FACC15","#FB923C"]},"icon":{"type":"emoji","data":"😴"}},"sort_order":93},
                    {"overlay_id":"caption:cc_meme_06","source":"remote","caption":{"type":"static_content","text":"Định học bài thì điện thoại rung","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["🤣","🤡","💀","😭"],"background":{"colors":["#22C55E","#15803D"]},"icon":{"type":"emoji","data":"📱"}},"sort_order":94},
                    {"overlay_id":"caption:cc_meme_07","source":"remote","caption":{"type":"static_content","text":"Mình là ai, đây là đâu","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["🤣","🤡","💀","😭"],"background":{"colors":["#F472B6","#8B5CF6"]},"icon":{"type":"emoji","data":"🌀"}},"sort_order":95},
                    {"overlay_id":"caption:cc_meme_08","source":"remote","caption":{"type":"static_content","text":"Đã xem, không rep","text_color":"#0F172A","max_lines":1,"suggested_reactions":["🤣","🤡","💀","😭"],"background":{"colors":["#F1F5F9","#CBD5E1"]},"icon":{"type":"emoji","data":"👀"}},"sort_order":96},
                    {"overlay_id":"caption:cc_meme_09","source":"remote","caption":{"type":"static_content","text":"Vừa ăn vừa nghĩ ăn gì tiếp","text_color":"#1F1300","max_lines":1,"suggested_reactions":["🤣","🤡","💀","😭"],"background":{"colors":["#FACC15","#FB923C"]},"icon":{"type":"emoji","data":"🍜"}},"sort_order":97},
                    {"overlay_id":"caption:cc_meme_10","source":"remote","caption":{"type":"static_content","text":"Đi chụp ảnh, quên chụp ảnh","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["🤣","🤡","💀","😭"],"background":{"colors":["#22C55E","#15803D"]},"icon":{"type":"emoji","data":"📷"}},"sort_order":98},
                    {"overlay_id":"caption:cc_meme_11","source":"remote","caption":{"type":"static_content","text":"Đẹp nhưng vô tri","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["🤣","🤡","💀","😭"],"background":{"colors":["#F472B6","#8B5CF6"]},"icon":{"type":"emoji","data":"🐸"}},"sort_order":99},
                    {"overlay_id":"caption:cc_meme_12","source":"remote","caption":{"type":"static_content","text":"Còn thở là còn gỡ","text_color":"#0F172A","max_lines":1,"suggested_reactions":["🤣","🤡","💀","😭"],"background":{"colors":["#F1F5F9","#CBD5E1"]},"icon":{"type":"emoji","data":"💨"}},"sort_order":100},
                    {"overlay_id":"caption:cc_meme_13","source":"remote","caption":{"type":"static_content","text":"Mai tính, giờ ngủ","text_color":"#1F1300","max_lines":1,"suggested_reactions":["🤣","🤡","💀","😭"],"background":{"colors":["#FACC15","#FB923C"]},"icon":{"type":"emoji","data":"🛌"}},"sort_order":101},
                    {"overlay_id":"caption:cc_meme_14","source":"remote","caption":{"type":"static_content","text":"Khó quá thì bỏ qua","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["🤣","🤡","💀","😭"],"background":{"colors":["#22C55E","#15803D"]},"icon":{"type":"emoji","data":"⏭️"}},"sort_order":102},
                    {"overlay_id":"caption:cc_meme_15","source":"remote","caption":{"type":"static_content","text":"Tâm hồn ăn uống","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["🤣","🤡","💀","😭"],"background":{"colors":["#F472B6","#8B5CF6"]},"icon":{"type":"emoji","data":"🍕"}},"sort_order":103},
                    {"overlay_id":"caption:cc_meme_16","source":"remote","caption":{"type":"static_content","text":"Đang cố gắng làm người lớn","text_color":"#0F172A","max_lines":1,"suggested_reactions":["🤣","🤡","💀","😭"],"background":{"colors":["#F1F5F9","#CBD5E1"]},"icon":{"type":"emoji","data":"🧒"}},"sort_order":104},
                    {"overlay_id":"caption:cc_meme_17","source":"remote","caption":{"type":"static_content","text":"Tôi là con mèo","text_color":"#1F1300","max_lines":1,"suggested_reactions":["🤣","🤡","💀","😭"],"background":{"colors":["#FACC15","#FB923C"]},"icon":{"type":"emoji","data":"🐱"}},"sort_order":105},
                    {"overlay_id":"caption:cc_meme_18","source":"remote","caption":{"type":"static_content","text":"Hôm nay ai mời cơm","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["🤣","🤡","💀","😭"],"background":{"colors":["#22C55E","#15803D"]},"icon":{"type":"emoji","data":"🍱"}},"sort_order":106},
                    {"overlay_id":"caption:cc_meme_19","source":"remote","caption":{"type":"static_content","text":"Báo cáo: vẫn chưa giàu","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["🤣","🤡","💀","😭"],"background":{"colors":["#F472B6","#8B5CF6"]},"icon":{"type":"emoji","data":"📉"}},"sort_order":107},
                    {"overlay_id":"caption:cc_meme_20","source":"remote","caption":{"type":"static_content","text":"Lười là một nghệ thuật","text_color":"#0F172A","max_lines":1,"suggested_reactions":["🤣","🤡","💀","😭"],"background":{"colors":["#F1F5F9","#CBD5E1"]},"icon":{"type":"emoji","data":"🎨"}},"sort_order":108},
                    {"overlay_id":"caption:cc_meme_21","source":"remote","caption":{"type":"static_content","text":"Chạy deadline như chạy giặc","text_color":"#1F1300","max_lines":1,"suggested_reactions":["🤣","🤡","💀","😭"],"background":{"colors":["#FACC15","#FB923C"]},"icon":{"type":"emoji","data":"🏃"}},"sort_order":109},
                    {"overlay_id":"caption:cc_meme_22","source":"remote","caption":{"type":"static_content","text":"Ủa rồi sao nữa","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["🤣","🤡","💀","😭"],"background":{"colors":["#22C55E","#15803D"]},"icon":{"type":"emoji","data":"🤨"}},"sort_order":110},
                ]
            },
            {
                section: "🫠 Mood Hôm Nay",
                items: [
                    {"overlay_id":"caption:cc_mood_01","source":"remote","caption":{"type":"static_content","text":"Hôm nay hơi mệt","text_color":"#F8FAFC","max_lines":1,"suggested_reactions":["🫠","🥲","😮‍💨","🫂"],"background":{"colors":["#64748B","#1E293B"]},"icon":{"type":"emoji","data":"🫠"}},"sort_order":111},
                    {"overlay_id":"caption:cc_mood_02","source":"remote","caption":{"type":"static_content","text":"Cần một ngày nghỉ","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["🫠","🥲","😮‍💨","🫂"],"background":{"colors":["#A78BFA","#6366F1"]},"icon":{"type":"emoji","data":"🏝️"}},"sort_order":112},
                    {"overlay_id":"caption:cc_mood_03","source":"remote","caption":{"type":"static_content","text":"Mood: muốn về nhà","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["🫠","🥲","😮‍💨","🫂"],"background":{"colors":["#FDBA74","#FB7185"]},"icon":{"type":"emoji","data":"🏠"}},"sort_order":113},
                    {"overlay_id":"caption:cc_mood_04","source":"remote","caption":{"type":"static_content","text":"Overthinking lúc 2 giờ sáng","text_color":"#1E293B","max_lines":1,"suggested_reactions":["🫠","🥲","😮‍💨","🫂"],"background":{"colors":["#E2E8F0","#94A3B8"]},"icon":{"type":"emoji","data":"🌙"}},"sort_order":114},
                    {"overlay_id":"caption:cc_mood_05","source":"remote","caption":{"type":"static_content","text":"Ổn mà, chắc vậy","text_color":"#F8FAFC","max_lines":1,"suggested_reactions":["🫠","🥲","😮‍💨","🫂"],"background":{"colors":["#64748B","#1E293B"]},"icon":{"type":"emoji","data":"🥲"}},"sort_order":115},
                    {"overlay_id":"caption:cc_mood_06","source":"remote","caption":{"type":"static_content","text":"Đang sạc lại năng lượng","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["🫠","🥲","😮‍💨","🫂"],"background":{"colors":["#A78BFA","#6366F1"]},"icon":{"type":"emoji","data":"🔌"}},"sort_order":116},
                    {"overlay_id":"caption:cc_mood_07","source":"remote","caption":{"type":"static_content","text":"Không vui cũng không buồn","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["🫠","🥲","😮‍💨","🫂"],"background":{"colors":["#FDBA74","#FB7185"]},"icon":{"type":"emoji","data":"😐"}},"sort_order":117},
                    {"overlay_id":"caption:cc_mood_08","source":"remote","caption":{"type":"static_content","text":"Muốn trốn đi một chút","text_color":"#1E293B","max_lines":1,"suggested_reactions":["🫠","🥲","😮‍💨","🫂"],"background":{"colors":["#E2E8F0","#94A3B8"]},"icon":{"type":"emoji","data":"🫧"}},"sort_order":118},
                    {"overlay_id":"caption:cc_mood_09","source":"remote","caption":{"type":"static_content","text":"Nghe nhạc buồn cho đỡ buồn","text_color":"#F8FAFC","max_lines":1,"suggested_reactions":["🫠","🥲","😮‍💨","🫂"],"background":{"colors":["#64748B","#1E293B"]},"icon":{"type":"emoji","data":"🎧"}},"sort_order":119},
                    {"overlay_id":"caption:cc_mood_10","source":"remote","caption":{"type":"static_content","text":"Thở thôi cũng thấy mệt","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["🫠","🥲","😮‍💨","🫂"],"background":{"colors":["#A78BFA","#6366F1"]},"icon":{"type":"emoji","data":"😮‍💨"}},"sort_order":120},
                    {"overlay_id":"caption:cc_mood_11","source":"remote","caption":{"type":"static_content","text":"Cần ai đó nói chuyện","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["🫠","🥲","😮‍💨","🫂"],"background":{"colors":["#FDBA74","#FB7185"]},"icon":{"type":"emoji","data":"💬"}},"sort_order":121},
                    {"overlay_id":"caption:cc_mood_12","source":"remote","caption":{"type":"static_content","text":"Hôm nay tự thưởng bản thân","text_color":"#1E293B","max_lines":1,"suggested_reactions":["🫠","🥲","😮‍💨","🫂"],"background":{"colors":["#E2E8F0","#94A3B8"]},"icon":{"type":"emoji","data":"🎁"}},"sort_order":122},
                    {"overlay_id":"caption:cc_mood_13","source":"remote","caption":{"type":"static_content","text":"Chậm lại một chút","text_color":"#F8FAFC","max_lines":1,"suggested_reactions":["🫠","🥲","😮‍💨","🫂"],"background":{"colors":["#64748B","#1E293B"]},"icon":{"type":"emoji","data":"🐢"}},"sort_order":123},
                    {"overlay_id":"caption:cc_mood_14","source":"remote","caption":{"type":"static_content","text":"Mai lại là một ngày mới","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["🫠","🥲","😮‍💨","🫂"],"background":{"colors":["#A78BFA","#6366F1"]},"icon":{"type":"emoji","data":"🌅"}},"sort_order":124},
                    {"overlay_id":"caption:cc_mood_15","source":"remote","caption":{"type":"static_content","text":"Tạm offline vài hôm","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["🫠","🥲","😮‍💨","🫂"],"background":{"colors":["#FDBA74","#FB7185"]},"icon":{"type":"emoji","data":"📴"}},"sort_order":125},
                    {"overlay_id":"caption:cc_mood_16","source":"remote","caption":{"type":"static_content","text":"Đã cố gắng rồi đó","text_color":"#1E293B","max_lines":1,"suggested_reactions":["🫠","🥲","😮‍💨","🫂"],"background":{"colors":["#E2E8F0","#94A3B8"]},"icon":{"type":"emoji","data":"💪"}},"sort_order":126},
                    {"overlay_id":"caption:cc_mood_17","source":"remote","caption":{"type":"static_content","text":"Ôm cái nào","text_color":"#F8FAFC","max_lines":1,"suggested_reactions":["🫠","🥲","😮‍💨","🫂"],"background":{"colors":["#64748B","#1E293B"]},"icon":{"type":"emoji","data":"🫂"}},"sort_order":127},
                    {"overlay_id":"caption:cc_mood_18","source":"remote","caption":{"type":"static_content","text":"Ngày dài nhưng vẫn ổn","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["🫠","🥲","😮‍💨","🫂"],"background":{"colors":["#A78BFA","#6366F1"]},"icon":{"type":"emoji","data":"🌤️"}},"sort_order":128},
                ]
            },
            {
                section: "💸 Deadline & Ví Mỏng",
                items: [
                    {"overlay_id":"caption:cc_money_01","source":"remote","caption":{"type":"static_content","text":"Ví mỏng như lá lúa","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["💸","😭","📚","🙏"],"background":{"colors":["#16A34A","#065F46"]},"icon":{"type":"emoji","data":"💸"}},"sort_order":129},
                    {"overlay_id":"caption:cc_money_02","source":"remote","caption":{"type":"static_content","text":"Lương về là lương đi","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["💸","😭","📚","🙏"],"background":{"colors":["#EF4444","#991B1B"]},"icon":{"type":"emoji","data":"🪽"}},"sort_order":130},
                    {"overlay_id":"caption:cc_money_03","source":"remote","caption":{"type":"static_content","text":"Deadline dí sát nút","text_color":"#3B2F00","max_lines":1,"suggested_reactions":["💸","😭","📚","🙏"],"background":{"colors":["#FDE047","#EAB308"]},"icon":{"type":"emoji","data":"⏰"}},"sort_order":131},
                    {"overlay_id":"caption:cc_money_04","source":"remote","caption":{"type":"static_content","text":"Còn 3 ngày nữa mới lương","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["💸","😭","📚","🙏"],"background":{"colors":["#0EA5E9","#0369A1"]},"icon":{"type":"emoji","data":"📅"}},"sort_order":132},
                    {"overlay_id":"caption:cc_money_05","source":"remote","caption":{"type":"static_content","text":"Học bài thâu đêm","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["💸","😭","📚","🙏"],"background":{"colors":["#16A34A","#065F46"]},"icon":{"type":"emoji","data":"📚"}},"sort_order":133},
                    {"overlay_id":"caption:cc_money_06","source":"remote","caption":{"type":"static_content","text":"Thứ Hai lại tới rồi","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["💸","😭","📚","🙏"],"background":{"colors":["#EF4444","#991B1B"]},"icon":{"type":"emoji","data":"😩"}},"sort_order":134},
                    {"overlay_id":"caption:cc_money_07","source":"remote","caption":{"type":"static_content","text":"Tiết kiệm từ ngày mai","text_color":"#3B2F00","max_lines":1,"suggested_reactions":["💸","😭","📚","🙏"],"background":{"colors":["#FDE047","#EAB308"]},"icon":{"type":"emoji","data":"🐷"}},"sort_order":135},
                    {"overlay_id":"caption:cc_money_08","source":"remote","caption":{"type":"static_content","text":"Chạy KPI mệt xỉu","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["💸","😭","📚","🙏"],"background":{"colors":["#0EA5E9","#0369A1"]},"icon":{"type":"emoji","data":"📈"}},"sort_order":136},
                    {"overlay_id":"caption:cc_money_09","source":"remote","caption":{"type":"static_content","text":"Họp xong quên họp gì","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["💸","😭","📚","🙏"],"background":{"colors":["#16A34A","#065F46"]},"icon":{"type":"emoji","data":"🗂️"}},"sort_order":137},
                    {"overlay_id":"caption:cc_money_10","source":"remote","caption":{"type":"static_content","text":"Mì gói cuối tháng","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["💸","😭","📚","🙏"],"background":{"colors":["#EF4444","#991B1B"]},"icon":{"type":"emoji","data":"🍜"}},"sort_order":138},
                    {"overlay_id":"caption:cc_money_11","source":"remote","caption":{"type":"static_content","text":"Đi làm vì đam mê… và tiền","text_color":"#3B2F00","max_lines":1,"suggested_reactions":["💸","😭","📚","🙏"],"background":{"colors":["#FDE047","#EAB308"]},"icon":{"type":"emoji","data":"💼"}},"sort_order":139},
                    {"overlay_id":"caption:cc_money_12","source":"remote","caption":{"type":"static_content","text":"Thi xong rồi, quẩy thôi","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["💸","😭","📚","🙏"],"background":{"colors":["#0EA5E9","#0369A1"]},"icon":{"type":"emoji","data":"🎉"}},"sort_order":140},
                    {"overlay_id":"caption:cc_money_13","source":"remote","caption":{"type":"static_content","text":"Sắp nộp bài mà chưa làm","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["💸","😭","📚","🙏"],"background":{"colors":["#16A34A","#065F46"]},"icon":{"type":"emoji","data":"📝"}},"sort_order":141},
                    {"overlay_id":"caption:cc_money_14","source":"remote","caption":{"type":"static_content","text":"Cà phê là chân ái","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["💸","😭","📚","🙏"],"background":{"colors":["#EF4444","#991B1B"]},"icon":{"type":"emoji","data":"☕"}},"sort_order":142},
                    {"overlay_id":"caption:cc_money_15","source":"remote","caption":{"type":"static_content","text":"Shopping xong hết tiền","text_color":"#3B2F00","max_lines":1,"suggested_reactions":["💸","😭","📚","🙏"],"background":{"colors":["#FDE047","#EAB308"]},"icon":{"type":"emoji","data":"🛍️"}},"sort_order":143},
                    {"overlay_id":"caption:cc_money_16","source":"remote","caption":{"type":"static_content","text":"Mai đi làm sớm","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["💸","😭","📚","🙏"],"background":{"colors":["#0EA5E9","#0369A1"]},"icon":{"type":"emoji","data":"🚌"}},"sort_order":144},
                ]
            },
            {
                section: "☕ Daily & Đời Sống",
                items: [
                    {"overlay_id":"caption:cc_daily_01","source":"remote","caption":{"type":"static_content","text":"Cà phê sáng nay","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["☕","🌿","📸","😋"],"background":{"colors":["#D6B98C","#8B5E34"]},"icon":{"type":"emoji","data":"☕"}},"sort_order":145},
                    {"overlay_id":"caption:cc_daily_02","source":"remote","caption":{"type":"static_content","text":"Đi dạo cuối tuần","text_color":"#064E3B","max_lines":1,"suggested_reactions":["☕","🌿","📸","😋"],"background":{"colors":["#86EFAC","#22C55E"]},"icon":{"type":"emoji","data":"🚶"}},"sort_order":146},
                    {"overlay_id":"caption:cc_daily_03","source":"remote","caption":{"type":"static_content","text":"Bữa trưa ngon quá","text_color":"#101010","max_lines":1,"suggested_reactions":["☕","🌿","📸","😋"],"background":{"colors":["#FFFFFF","#DBDBDB"]},"icon":{"type":"emoji","data":"😋"}},"sort_order":147},
                    {"overlay_id":"caption:cc_daily_04","source":"remote","caption":{"type":"static_content","text":"Trời hôm nay đẹp ghê","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["☕","🌿","📸","😋"],"background":{"colors":["#FCA5A5","#F97316"]},"icon":{"type":"emoji","data":"🌤️"}},"sort_order":148},
                    {"overlay_id":"caption:cc_daily_05","source":"remote","caption":{"type":"static_content","text":"Đang trên đường về","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["☕","🌿","📸","😋"],"background":{"colors":["#D6B98C","#8B5E34"]},"icon":{"type":"emoji","data":"🛵"}},"sort_order":149},
                    {"overlay_id":"caption:cc_daily_06","source":"remote","caption":{"type":"static_content","text":"Gym xong rồi nè","text_color":"#064E3B","max_lines":1,"suggested_reactions":["☕","🌿","📸","😋"],"background":{"colors":["#86EFAC","#22C55E"]},"icon":{"type":"emoji","data":"🏋️"}},"sort_order":150},
                    {"overlay_id":"caption:cc_daily_07","source":"remote","caption":{"type":"static_content","text":"Đọc sách một chút","text_color":"#101010","max_lines":1,"suggested_reactions":["☕","🌿","📸","😋"],"background":{"colors":["#FFFFFF","#DBDBDB"]},"icon":{"type":"emoji","data":"📖"}},"sort_order":151},
                    {"overlay_id":"caption:cc_daily_08","source":"remote","caption":{"type":"static_content","text":"Ở nhà nấu ăn","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["☕","🌿","📸","😋"],"background":{"colors":["#FCA5A5","#F97316"]},"icon":{"type":"emoji","data":"🍳"}},"sort_order":152},
                    {"overlay_id":"caption:cc_daily_09","source":"remote","caption":{"type":"static_content","text":"Ngắm hoàng hôn","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["☕","🌿","📸","😋"],"background":{"colors":["#D6B98C","#8B5E34"]},"icon":{"type":"emoji","data":"🌇"}},"sort_order":153},
                    {"overlay_id":"caption:cc_daily_10","source":"remote","caption":{"type":"static_content","text":"Tối nay xem phim gì","text_color":"#064E3B","max_lines":1,"suggested_reactions":["☕","🌿","📸","😋"],"background":{"colors":["#86EFAC","#22C55E"]},"icon":{"type":"emoji","data":"🍿"}},"sort_order":154},
                    {"overlay_id":"caption:cc_daily_11","source":"remote","caption":{"type":"static_content","text":"Chăm cây xanh","text_color":"#101010","max_lines":1,"suggested_reactions":["☕","🌿","📸","😋"],"background":{"colors":["#FFFFFF","#DBDBDB"]},"icon":{"type":"emoji","data":"🌿"}},"sort_order":155},
                    {"overlay_id":"caption:cc_daily_12","source":"remote","caption":{"type":"static_content","text":"Dọn phòng sạch bong","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["☕","🌿","📸","😋"],"background":{"colors":["#FCA5A5","#F97316"]},"icon":{"type":"emoji","data":"🧹"}},"sort_order":156},
                    {"overlay_id":"caption:cc_daily_13","source":"remote","caption":{"type":"static_content","text":"Chụp vội một tấm","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["☕","🌿","📸","😋"],"background":{"colors":["#D6B98C","#8B5E34"]},"icon":{"type":"emoji","data":"📸"}},"sort_order":157},
                    {"overlay_id":"caption:cc_daily_14","source":"remote","caption":{"type":"static_content","text":"Đi chợ cùng mẹ","text_color":"#064E3B","max_lines":1,"suggested_reactions":["☕","🌿","📸","😋"],"background":{"colors":["#86EFAC","#22C55E"]},"icon":{"type":"emoji","data":"🛒"}},"sort_order":158},
                    {"overlay_id":"caption:cc_daily_15","source":"remote","caption":{"type":"static_content","text":"Mèo nhà mình nè","text_color":"#101010","max_lines":1,"suggested_reactions":["☕","🌿","📸","😋"],"background":{"colors":["#FFFFFF","#DBDBDB"]},"icon":{"type":"emoji","data":"🐈"}},"sort_order":159},
                    {"overlay_id":"caption:cc_daily_16","source":"remote","caption":{"type":"static_content","text":"Đi cà phê với bạn thân","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["☕","🌿","📸","😋"],"background":{"colors":["#FCA5A5","#F97316"]},"icon":{"type":"emoji","data":"👯"}},"sort_order":160},
                    {"overlay_id":"caption:cc_daily_17","source":"remote","caption":{"type":"static_content","text":"Sáng nay dậy sớm","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["☕","🌿","📸","😋"],"background":{"colors":["#D6B98C","#8B5E34"]},"icon":{"type":"emoji","data":"⏰"}},"sort_order":161},
                    {"overlay_id":"caption:cc_daily_18","source":"remote","caption":{"type":"static_content","text":"Ngủ ngon nha","text_color":"#064E3B","max_lines":1,"suggested_reactions":["☕","🌿","📸","😋"],"background":{"colors":["#86EFAC","#22C55E"]},"icon":{"type":"emoji","data":"🌙"}},"sort_order":162},
                ]
            },
            {
                section: "🧊 Kính Mờ Cute",
                items: [
                    {"overlay_id":"caption:cc_glass_01","source":"remote","caption":{"type":"static_content","text":"Bao trà sữa đi rồi thương","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["🧋","🥺","💗","🫶"],"background":{"colors":["#FF6B9D55","#FF2D6E40"],"material_blur":"ultra_thin"},"icon":{"type":"emoji","data":"🧋"}},"sort_order":163},
                    {"overlay_id":"caption:cc_glass_02","source":"remote","caption":{"type":"static_content","text":"Dễ thương xíu thôi","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["🧋","🥺","💗","🫶"],"background":{"colors":["#60A5FA55","#2563EB40"],"material_blur":"thin"},"icon":{"type":"emoji","data":"🥺"}},"sort_order":164},
                    {"overlay_id":"caption:cc_glass_03","source":"remote","caption":{"type":"static_content","text":"Cute hột me","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["🧋","🥺","💗","🫶"],"background":{"colors":["#A78BFA55","#7C3AED40"],"material_blur":"regular"},"icon":{"type":"emoji","data":"🍬"}},"sort_order":165},
                    {"overlay_id":"caption:cc_glass_04","source":"remote","caption":{"type":"static_content","text":"Bé ngoan ăn ngủ đúng giờ","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["🧋","🥺","💗","🫶"],"background":{"colors":["#FFFFFF66","#FFFFFF33"],"material_blur":"thin"},"icon":{"type":"emoji","data":"🍼"}},"sort_order":166},
                    {"overlay_id":"caption:cc_glass_05","source":"remote","caption":{"type":"static_content","text":"Một chút ngọt ngào","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["🧋","🥺","💗","🫶"],"background":{"colors":["#FF6B9D55","#FF2D6E40"],"material_blur":"ultra_thin"},"icon":{"type":"emoji","data":"🍓"}},"sort_order":167},
                    {"overlay_id":"caption:cc_glass_06","source":"remote","caption":{"type":"static_content","text":"Hôm nay nhẹ nhàng","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["🧋","🥺","💗","🫶"],"background":{"colors":["#60A5FA55","#2563EB40"],"material_blur":"thin"},"icon":{"type":"emoji","data":"☁️"}},"sort_order":168},
                    {"overlay_id":"caption:cc_glass_07","source":"remote","caption":{"type":"static_content","text":"Mây trôi lững lờ","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["🧋","🥺","💗","🫶"],"background":{"colors":["#A78BFA55","#7C3AED40"],"material_blur":"regular"},"icon":{"type":"emoji","data":"🌥️"}},"sort_order":169},
                    {"overlay_id":"caption:cc_glass_08","source":"remote","caption":{"type":"static_content","text":"Mắt long lanh","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["🧋","🥺","💗","🫶"],"background":{"colors":["#FFFFFF66","#FFFFFF33"],"material_blur":"thin"},"icon":{"type":"emoji","data":"✨"}},"sort_order":170},
                    {"overlay_id":"caption:cc_glass_09","source":"remote","caption":{"type":"static_content","text":"Nụ cười tỏa nắng","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["🧋","🥺","💗","🫶"],"background":{"colors":["#FF6B9D55","#FF2D6E40"],"material_blur":"ultra_thin"},"icon":{"type":"emoji","data":"🌞"}},"sort_order":171},
                    {"overlay_id":"caption:cc_glass_10","source":"remote","caption":{"type":"static_content","text":"Bánh bèo vô dụng","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["🧋","🥺","💗","🫶"],"background":{"colors":["#60A5FA55","#2563EB40"],"material_blur":"thin"},"icon":{"type":"emoji","data":"🎀"}},"sort_order":172},
                    {"overlay_id":"caption:cc_glass_11","source":"remote","caption":{"type":"static_content","text":"Gấu bông biết đi","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["🧋","🥺","💗","🫶"],"background":{"colors":["#A78BFA55","#7C3AED40"],"material_blur":"regular"},"icon":{"type":"emoji","data":"🧸"}},"sort_order":173},
                    {"overlay_id":"caption:cc_glass_12","source":"remote","caption":{"type":"static_content","text":"Ngọt hơn đường","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["🧋","🥺","💗","🫶"],"background":{"colors":["#FFFFFF66","#FFFFFF33"],"material_blur":"thin"},"icon":{"type":"emoji","data":"🍭"}},"sort_order":174},
                ]
            },
            {
                section: "✅ CarrotCoder Chứng Nhận",
                items: [
                    {"overlay_id":"caption:cc_cert_01","source":"remote","caption":{"type":"static_content","text":"Đã xác minh: siêu cute","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["✅","🏆","😎","🥕"],"background":{"colors":["#35B5E8","#19A1D8"]},"icon":{"type":"sf_symbol","data":"checkmark.seal.fill","sfSymbol":"checkmark.seal.fill","color":"#FFFFFF"}},"sort_order":175},
                    {"overlay_id":"caption:cc_cert_02","source":"remote","caption":{"type":"static_content","text":"Đã xác minh: xinh gái","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["✅","🏆","😎","🥕"],"background":{"colors":["#FFD45C","#F5B91E"]},"icon":{"type":"sf_symbol","data":"checkmark.seal.fill","sfSymbol":"checkmark.seal.fill","color":"#FFFFFF"}},"sort_order":176},
                    {"overlay_id":"caption:cc_cert_03","source":"remote","caption":{"type":"static_content","text":"Đã xác minh: đẹp trai","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["✅","🏆","😎","🥕"],"background":{"colors":["#FF638B","#E53E6A"]},"icon":{"type":"sf_symbol","data":"checkmark.seal.fill","sfSymbol":"checkmark.seal.fill","color":"#FFFFFF"}},"sort_order":177},
                    {"overlay_id":"caption:cc_cert_04","source":"remote","caption":{"type":"static_content","text":"Đã xác minh: người yêu tốt","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["✅","🏆","😎","🥕"],"background":{"colors":["#22C55E","#15803D"]},"icon":{"type":"sf_symbol","data":"checkmark.seal.fill","sfSymbol":"checkmark.seal.fill","color":"#FFFFFF"}},"sort_order":178},
                    {"overlay_id":"caption:cc_cert_05","source":"remote","caption":{"type":"static_content","text":"Đã xác minh: bạn thân xịn","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["✅","🏆","😎","🥕"],"background":{"colors":["#FF8A3D","#F2600C"]},"icon":{"type":"sf_symbol","data":"checkmark.seal.fill","sfSymbol":"checkmark.seal.fill","color":"#FFFFFF"}},"sort_order":179},
                    {"overlay_id":"caption:cc_cert_06","source":"remote","caption":{"type":"static_content","text":"Đã xác minh: chăm học","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["✅","🏆","😎","🥕"],"background":{"colors":["#35B5E8","#19A1D8"]},"icon":{"type":"sf_symbol","data":"checkmark.seal.fill","sfSymbol":"checkmark.seal.fill","color":"#FFFFFF"}},"sort_order":180},
                    {"overlay_id":"caption:cc_cert_07","source":"remote","caption":{"type":"static_content","text":"Đã xác minh: siêu đáng iu","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["✅","🏆","😎","🥕"],"background":{"colors":["#FFD45C","#F5B91E"]},"icon":{"type":"sf_symbol","data":"checkmark.seal.fill","sfSymbol":"checkmark.seal.fill","color":"#FFFFFF"}},"sort_order":181},
                    {"overlay_id":"caption:cc_cert_08","source":"remote","caption":{"type":"static_content","text":"Đã xác minh: chủ tịch tương lai","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["✅","🏆","😎","🥕"],"background":{"colors":["#FF638B","#E53E6A"]},"icon":{"type":"sf_symbol","data":"checkmark.seal.fill","sfSymbol":"checkmark.seal.fill","color":"#FFFFFF"}},"sort_order":182},
                    {"overlay_id":"caption:cc_cert_09","source":"remote","caption":{"type":"static_content","text":"Đã xác minh: ăn ngoan","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["✅","🏆","😎","🥕"],"background":{"colors":["#22C55E","#15803D"]},"icon":{"type":"sf_symbol","data":"checkmark.seal.fill","sfSymbol":"checkmark.seal.fill","color":"#FFFFFF"}},"sort_order":183},
                    {"overlay_id":"caption:cc_cert_10","source":"remote","caption":{"type":"static_content","text":"Đã xác minh: dậy sớm","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["✅","🏆","😎","🥕"],"background":{"colors":["#FF8A3D","#F2600C"]},"icon":{"type":"sf_symbol","data":"checkmark.seal.fill","sfSymbol":"checkmark.seal.fill","color":"#FFFFFF"}},"sort_order":184},
                    {"overlay_id":"caption:cc_cert_11","source":"remote","caption":{"type":"static_content","text":"Đã xác minh: tâm hồn đẹp","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["✅","🏆","😎","🥕"],"background":{"colors":["#35B5E8","#19A1D8"]},"icon":{"type":"sf_symbol","data":"checkmark.seal.fill","sfSymbol":"checkmark.seal.fill","color":"#FFFFFF"}},"sort_order":185},
                    {"overlay_id":"caption:cc_cert_12","source":"remote","caption":{"type":"static_content","text":"Đã xác minh: mê Locket","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["✅","🏆","😎","🥕"],"background":{"colors":["#FFD45C","#F5B91E"]},"icon":{"type":"sf_symbol","data":"checkmark.seal.fill","sfSymbol":"checkmark.seal.fill","color":"#FFFFFF"}},"sort_order":186},
                    {"overlay_id":"caption:cc_cert_13","source":"remote","caption":{"type":"static_content","text":"Đã xác minh: không drama","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["✅","🏆","😎","🥕"],"background":{"colors":["#FF638B","#E53E6A"]},"icon":{"type":"sf_symbol","data":"checkmark.seal.fill","sfSymbol":"checkmark.seal.fill","color":"#FFFFFF"}},"sort_order":187},
                    {"overlay_id":"caption:cc_cert_14","source":"remote","caption":{"type":"static_content","text":"Chứng nhận bởi CarrotCoder","text_color":"#FFFFFF","max_lines":1,"suggested_reactions":["✅","🏆","😎","🥕"],"background":{"colors":["#22C55E","#15803D"]},"icon":{"type":"emoji","data":"🥕"}},"sort_order":188},
                ]
            },
        ])
    });

    Object.assign(obj.entries, {
        birthday_feature_config: "{\"profile_menu\":true,\"prompt_interval\":1209600,\"show_frame\":true}",
        calendar_friend_birthdays: "{\"fetching\":true,\"calendar_display\":true,\"feature_popup\":true,\"settings_visibility_toggle_enabled\":true,\"fetch_ttl_seconds\":86400}",
        time_travel_rewind_v2_enabled: "true",
        time_travel_rewind_v2_share_templates: "{\"templates\":[\"rounded_square\",\"grid_collage\",\"cutout_collage\",\"rounded_square_bold\",\"wall_calendar\"],\"random_order\":false}",
        widget_rewind_event: "{\"uid\":\"rewind_monthly_september_2026\",\"override_monthly_schedule\":\"2026-09\",\"start_at\":\"2026-09-30T08:00:00\",\"end_at\":\"2026-10-01T12:00:00\",\"prefetch_moments\":false,\"playback_config\":{\"title\":\"September Rewind\",\"sticker_text\":\"Locket Rewind\",\"absolute_start_date\":\"2026-09-01T00:00:00Z\",\"absolute_end_date\":\"2026-09-29T23:00:00Z\",\"prompt_save\":true,\"prompt_share_options\":false,\"outro\":false,\"countdown\":true,\"campaign\":\"rewind_monthly_september_2026\"},\"widget_config\":{\"title\":\"September Rewind\"}}",
        rollcall_profile_memories_enabled: "true",
        rollcall_profile_memories_config: "{\"share_previews\":true,\"reactions\":true,\"current_week_placeholder\":true}",
        memory_notification_display_config: "{\"calendar_presentation_mode\":\"full\",\"badge_expiration_seconds\":172800,\"pending_memory_badge\":true}",
        rollcall_enabled: "true",
        rollcall_profile_button: "true",
        locket_yearbook_story_sharing_encouraged: "true",
        calendar_rewind_enabled: "true",
        rollcall_profile_memories_enabled: "true",
        rollcall_memories_streaks_enabled: "true"
    });

    Object.assign(obj.entries, {
        streak_reminders: "true",
        catch_up_show_nav_bar: "true",
        pad_server_friend_suggestions: "true",
        widget_last_sent_indicator: "true",
        widget_stale_state_enabled: "true",
        share_history_prompt_enabled: "true",
        show_no_friends_bottom_sheet: "true",
        share_history_config: JSON.stringify({ prompt_enabled: true, fetching_enabled: true })
    });

    // ===== Bật: Photobooth + Hẹn giờ chụp + Trả lời bằng ảnh =====
    Object.assign(obj.entries, {
        photobooth: "true",
        photobooth_enabled: "true",
        photo_booth_enabled: "true",
        photobooth_camera_enabled: "true",
        photobooth_strip_enabled: "true",
        photobooth_button_enabled: "true",
        photobooth_icon_enabled: "true",
        grid_capture_enabled: "true",
        multishot_enabled: "true",
        multi_shot_enabled: "true",
        camera_mode_options: JSON.stringify(["normal", "dual", "photobooth", "video"]),
        camera_modes_list: JSON.stringify(["normal", "dual", "photobooth", "video"]),
        timer_enabled: "true",
        camera_timer: "true",
        camera_timer_enabled: "true",
        self_timer_enabled: "true",
        camera_self_timer_enabled: "true",
        photo_timer_enabled: "true",
        capture_timer_enabled: "true",
        countdown_timer: "true",
        countdown_timer_enabled: "true",
        countdown_enabled: "true",
        camera_countdown_options: JSON.stringify([3, 5, 10]),
        reply_moment_photo_enabled: "true",
        photo_reply_enabled: "true",
        moment_photo_reply_enabled: "true",
        history_camera_reply_enabled: "true"
    });

    // Gộp thêm vào feature_gates và camera (giữ nguyên các giá trị cũ)
    try {
        var gates = JSON.parse(obj.entries.feature_gates || "{}");
        ["photobooth", "photo_booth", "photobooth_mode", "photobooth_camera", "photobooth_strip",
         "photobooth_button", "photobooth_icon", "grid_capture", "camera_mode", "camera_modes",
         "camera_mode_button", "camera_timer", "countdown_timer", "timer", "countdown", "self_timer",
         "reply_moment_photo", "direct_message_camera_reply", "photo_reply", "moment_photo_reply",
         "reply_moment_with_photo", "history_photo_reply"].forEach(function (k) { gates[k] = "enabled"; });
        obj.entries.feature_gates = JSON.stringify(gates);
    } catch (e) {}
    try {
        var cam = JSON.parse(obj.entries.camera || "{}");
        cam.timer = true; cam.self_timer = true; cam.countdown_timer = true;
        obj.entries.camera = JSON.stringify(cam);
    } catch (e) {}


    // ===== Giao diện camera mới: viewfinder + hẹn giờ + photobooth (theo RemoteConfig c9d7d0aa) =====
    Object.assign(obj.entries, {
        ai_looks: "true",
        ai_looks_enabled: "true",
        camera_controls: "true",
        camera_controls_redesign: "true",
        camera_looks_enabled: "true",
        camera_lut: "true",
        camera_lut_enabled: "true",
        camera_luts: "true",
        camera_luts_enabled: "true",
        camera_mode: "true",
        camera_mode_button: "true",
        camera_mode_button_enabled: "true",
        camera_mode_enabled: "true",
        camera_mode_picker: "true",
        camera_mode_picker_enabled: "true",
        camera_mode_selector: "true",
        camera_mode_selector_enabled: "true",
        camera_modes: "true",
        camera_modes_enabled: "true",
        camera_presets_enabled: "true",
        camera_ultra_wide_enabled: "true",
        camera_viewfinder_controls: "true",
        camera_viewfinder_controls_enabled: "true",
        camera_volume_button_enabled: "true",
        camera_zoom_controls_enabled: "true",
        camera_zoom_enabled: "true",
        layout_picker_enabled: "true",
        locket_looks: "true",
        locket_looks_enabled: "true",
        looks: "true",
        looks_enabled: "true",
        viewfinder_controls: "true",
        viewfinder_controls_enabled: "true",
        viewfinder_redesign: "true",
        viewfinder_redesign_enabled: "true",
        zoom_controls: "true",
        zoom_controls_enabled: "true",
        zoom_selector_enabled: "true"
    });
    try {
        var g = JSON.parse(obj.entries.feature_gates || "{}");
        var go = JSON.parse(obj.entries.feature_gates_override || "{}");
        ["ai_looks", "aspect_ratio", "aspect_ratio_picker", "beauty_filter", "beauty_filters", "camera_color_filter", "camera_color_filters", "camera_controls", "camera_controls_redesign", "camera_controls_v2", "camera_filter", "camera_filter_palette", "camera_filter_sheet", "camera_filters", "camera_looks", "camera_lut", "camera_luts", "camera_mode", "camera_mode_button", "camera_mode_picker", "camera_mode_selector", "camera_mode_toggle", "camera_modes", "camera_modes_picker", "camera_presets", "camera_style_filter", "camera_style_filters", "camera_timer", "camera_ultra_wide", "camera_viewfinder_controls", "camera_zoom", "countdown", "countdown_timer", "custom_looks", "direct_message_camera_reply", "face_filter", "face_filters", "grid_capture", "history_activity_reply", "history_photo_reply", "layout_picker", "locket_looks", "looks", "moment_photo_reply", "overlay_navigator", "overlay_navigator_enabled", "overlay_picker", "overlay_picker_enabled", "overlays", "photo_booth", "photo_reply", "photobooth", "photobooth_button", "photobooth_camera", "photobooth_icon", "photobooth_mode", "photobooth_strip", "presets", "reply_moment_photo", "reply_moment_with_photo", "self_timer", "style_filter", "style_filters", "timer", "viewfinder_controls", "viewfinder_redesign", "zoom", "zoom_controls", "zoom_selector"].forEach(function (k) { g[k] = "enabled"; go[k] = "enabled"; });
        obj.entries.feature_gates = JSON.stringify(g);
        obj.entries.feature_gates_override = JSON.stringify(go);
    } catch (e) {}
    try {
        var cam = JSON.parse(obj.entries.camera || "{}");
        var add = {"ultra_wide": true, "ultraWide": true, "telephoto": true, "lanczos": true, "srgb": true, "flash_button": true, "flashButton": true, "volume_button": true, "volumeButton": true, "filters": true, "looks": true, "camera_filter": true, "microphone": true, "microphone_button": true, "microphoneButton": true, "camera_microphone": true, "cameraMicrophone": true, "camera_microphone_enabled": true, "cameraMicrophoneEnabled": true, "video_sound": true, "videoSound": true, "sound": true, "audio": true, "audio_enabled": true, "sound_enabled": true, "record_audio": true, "timer": true, "self_timer": true, "countdown_timer": true};
        Object.keys(add).forEach(function (k) { if (!(k in cam)) cam[k] = add[k]; });
        obj.entries.camera = JSON.stringify(cam);
    } catch (e) {}

    // ===== Chọn kiểu máy ảnh (Digicam / Film / Instant...) + bộ lọc kiểu (theo RemoteConfig c9d7d0aa) =====
    Object.assign(obj.entries, {
        camera_styles_enabled: "true",
        camera_style_filters: "true",
        style_filters: "true",
        style_filters_enabled: "true",
        camera_theme_enabled: "true",
        gold_camera_themes: "true",
        camera_themes: "[{\"uid\": \"gold\", \"title\": \"Gold\", \"background\": \"#1C1A17\", \"foreground\": \"#FFFFFF\", \"accent\": \"#E5C158\"}, {\"uid\": \"hotToGo\", \"title\": \"Hot To Go\", \"background\": \"#2A0B12\", \"foreground\": \"#FFFFFF\", \"accent\": \"#FF4D4D\"}, {\"uid\": \"sunrise\", \"title\": \"Sunrise\", \"background\": \"#2A120A\", \"foreground\": \"#FFFFFF\", \"accent\": \"#FF9E2C\"}, {\"uid\": \"jewelry\", \"title\": \"Jewelry\", \"background\": \"#241A08\", \"foreground\": \"#FFFFFF\", \"accent\": \"#FFB800\"}, {\"uid\": \"mist\", \"title\": \"Mist\", \"background\": \"#1E242B\", \"foreground\": \"#FFFFFF\", \"accent\": \"#94A3B8\"}, {\"uid\": \"sea\", \"title\": \"Sea\", \"background\": \"#082220\", \"foreground\": \"#FFFFFF\", \"accent\": \"#14B8A6\"}, {\"uid\": \"neptune\", \"title\": \"Neptune\", \"background\": \"#0A1931\", \"foreground\": \"#FFFFFF\", \"accent\": \"#38BDF8\"}, {\"uid\": \"goulash\", \"title\": \"Goulash\", \"background\": \"#28110B\", \"foreground\": \"#FFFFFF\", \"accent\": \"#EA580C\"}, {\"uid\": \"orbit\", \"title\": \"Orbit\", \"background\": \"#1B0B2E\", \"foreground\": \"#FFFFFF\", \"accent\": \"#A855F7\"}, {\"uid\": \"bubbleGum\", \"title\": \"Bubble Gum\", \"background\": \"#2B0C1E\", \"foreground\": \"#FFFFFF\", \"accent\": \"#F472B6\"}, {\"uid\": \"cloud\", \"title\": \"Cloud\", \"background\": \"#18222D\", \"foreground\": \"#FFFFFF\", \"accent\": \"#7DD3FC\"}, {\"uid\": \"crystal\", \"title\": \"Crystal\", \"background\": \"#082026\", \"foreground\": \"#FFFFFF\", \"accent\": \"#22D3EE\"}, {\"uid\": \"midnight\", \"title\": \"Midnight\", \"background\": \"#09090B\", \"foreground\": \"#FFFFFF\", \"accent\": \"#CBD5E1\"}]",
        camera_filter_palette: "true",
        camera_filter_palette_enabled: "true",
        overlay_picker_enabled: "true",
        presets_enabled: "true"
    });


    // ===== PHOTOBOOTH RIÊNG CỦA TÔI =====
    // Chỉ cần sửa 2 chỗ: MY_BASE (nơi lưu ảnh) và danh sách MY_FRAMES.
    // Mỗi khung cần 2 file đặt cùng một chỗ (không cần thư mục):
    //   MY_BASE/<id>.png        (khung 1080x1080, ô trong suốt)
    //   MY_BASE/<id>_icon.png   (icon 256x256)
    try {
        var MY_BASE = "https://raw.githubusercontent.com/camt39/LocketGold/main/images";
        var LEGACY_MY_BASE = "https://raw.githubusercontent.com/carrotcoder04/CarrotLocket/refs/heads/main/photobooth";
        var MY_FRAMES = [
            { id: "my_pink_4cell", vi: "Khung 4 Ô Hồng", en: "Pink 4-Cell", c1: "#FF6FA5", c2: "#FFD1E3" },
            { id: "my_hello_kitty_4cell", vi: "Hello Kitty 4 Ô", en: "Hello Kitty 4-Cell", c1: "#FF70A6", c2: "#FFD6E8" },
            { id: "my_pink_polaroid", vi: "Khung Polaroid Hồng", en: "Pink Polaroid", c1: "#FF8FB5", c2: "#FFD6E4" },
            { id: "my_noel_4cell", vi: "Giáng Sinh 4 Ô", en: "Christmas 4-Cell", c1: "#C62828", c2: "#2E7D32" },
            { id: "my_noel_polaroid", vi: "Polaroid Giáng Sinh", en: "Christmas Polaroid", c1: "#1B5E20", c2: "#C62828" },
            { id: "my_new_year_2027", vi: "Năm Mới 2027", en: "Happy New Year 2027", c1: "#D4AF37", c2: "#1B1450" },
            { id: "my_tet_dinh_mui_4cell", vi: "Tết Đinh Mùi 4 Ô", en: "Lunar New Year 2027 4-Cell", c1: "#C8102E", c2: "#FFD23F" },
            { id: "my_li_xi_1cell", vi: "Bao Lì Xì", en: "Lucky Red Envelope", c1: "#C8102E", c2: "#F6C343" },
            { id: "my_valentine_heart", vi: "Valentine Trái Tim", en: "Valentine Heart", c1: "#FF4D7E", c2: "#FFC2D4" },
            { id: "my_y2k_4cell", vi: "Y2K Photo.exe", en: "Y2K Window", c1: "#7B5CFF", c2: "#45B6FF" },
            { id: "my_film_strip_3cell", vi: "Dải Film Kỷ Niệm", en: "Film Strip", c1: "#2B2B2B", c2: "#F28C28" },
            { id: "my_ban_tin_nong", vi: "Bản Tin Nóng", en: "Breaking News", c1: "#D50000", c2: "#0D1B3D" },
            { id: "my_hoa_don_1cell", vi: "Hoá Đơn Ngày Vui", en: "Happy Receipt", c1: "#FF8A65", c2: "#FFE0D1" },
            { id: "cmt_anhdim", vi: "Bình luận Ảnh Dìm", en: "Anh Dim Comment", c1: "#E84C64", c2: "#FF8798" },
            { id: "cmt_binh_luan_minh_tue", vi: "Bình luận Minh Tuệ", en: "Minh Tue Comment", c1: "#5B7FA3", c2: "#A7C7E8" },
            { id: "cmt_chi_can_mot_vet_xuoc", vi: "Chỉ Cần Một Vết Xước", en: "Just One Scratch", c1: "#111827", c2: "#4B5563" },
            { id: "cmt_chuano", vi: "Bông Hoa Chưa Nở", en: "Not Full Yet Comment", c1: "#2196D2", c2: "#F75E77" },
            { id: "cmt_dichup", vi: "Đi Chụp", en: "Going to Take Photos", c1: "#43A7A1", c2: "#FF626B" },
            { id: "cmt_duanma", vi: "Dự Án Ma", en: "Ghost Project", c1: "#528DB8", c2: "#D9E5ED" },
            { id: "cmt_flash", vi: "Bật Flash", en: "Flash On", c1: "#2E6B8D", c2: "#D44C68" },
            { id: "cmt_locket", vi: "Locket Việt Nam", en: "Locket Vietnam", c1: "#F2B600", c2: "#FFE38A" },
            { id: "cmt_phai_luon_tu_te", vi: "Phải Luôn Tử Tế", en: "Always Be Kind", c1: "#222222", c2: "#555555" },
            { id: "cmt_posst", vi: "Bài Đăng", en: "Post", c1: "#7D7A95", c2: "#C6C3D9" },
            { id: "cmt_siuu", vi: "Siuu", en: "Siuu", c1: "#3C9D8F", c2: "#BCE6DB" },
            { id: "cmt_sontung", vi: "Sơn Tùng M-TP", en: "Son Tung M-TP", c1: "#D84C68", c2: "#FFADB7" },
            { id: "cmt_xinh", vi: "Xinh", en: "Pretty", c1: "#43A6C8", c2: "#FF90A5" },
            { id: "pb_khung1_film_nostalgia", vi: "Film hoài niệm", en: "Film Nostalgia", c1: "#8A5A3B", c2: "#D9B38C" },
            { id: "pb_khung1_frame_classic_pb", vi: "Khung Photobooth Cổ điển", en: "Classic Photo Booth Frame", c1: "#3B332D", c2: "#D8C9AE" },
            { id: "pb_khung1_han_toan", vi: "Hận Toán", en: "Han Toan", c1: "#2879B9", c2: "#A9D8F2" },
            { id: "pb_khung1_hello_kitty_hong_pastel", vi: "Hello Kitty Hồng Pastel", en: "Hello Kitty Pink Pastel", c1: "#FF70A6", c2: "#FFD6E8" },
            { id: "pb_khung1_hello_kitty_pastel_ngot_ngao", vi: "Hello Kitty Pastel Ngọt Ngào", en: "Sweet Pastel Hello Kitty", c1: "#F58AB5", c2: "#FFE1EC" },
            { id: "pb_khung1_hoa_pastel_vien_xanh_xinh", vi: "Hoa Pastel Viền Xanh Xinh", en: "Pretty Pastel Flowers with Blue Border", c1: "#70AFC5", c2: "#D7EFCF" },
            { id: "pb_khung1_mat_tin_hieu", vi: "Mất Tín Hiệu", en: "Lost Signal", c1: "#252525", c2: "#E84B4B" },
            { id: "pb_khung1_ong_troi_that_bat_cong", vi: "Ông trời thật bất công", en: "Life Is So Unfair", group_vi: "Lối Sống", c1: "#252525", c2: "#F5E6CE" },
            { id: "pb_khung1_tao_song_sao", vi: "Tao sống sao?", en: "How Am I Supposed to Live?", group_vi: "Lối Sống", c1: "#2A2A2A", c2: "#E8E8E8" },
            { id: "pb_khung1_thieu_vang_ngot_ngao_cua_em", vi: "thiếu vắng ngọt ngào của em", en: "Missing Your Sweetness", group_vi: "Lối Sống", c1: "#513B39", c2: "#F2D7D4" },
            { id: "pb_khung1_tuyet_vong", vi: "tuyệt vọng", en: "Hopeless", group_vi: "Lối Sống", c1: "#222222", c2: "#E5E5E5" },
            { id: "pb_khung1_uoc_gi_buon_cung_ra_tien", vi: "uoc gi buon cung ra tien", en: "Wish Sadness Paid Money", group_vi: "Lối Sống", c1: "#252525", c2: "#E8D8B8" },
            { id: "pb_khung1_xinh_gai_tinh_quai", vi: "Xinh gái tinh quái", en: "Pretty and Mischievous", group_vi: "Lối Sống", c1: "#3A2E3D", c2: "#EBC8DF" },
            { id: "pb_khung1_yeu_giau_chu_co_phai_yeu_dau_dau_ma_doi_ghen", vi: "có gì đâu mà ghen?", en: "It's a Secret Crush, Why Are You Jealous?", group_vi: "Lối Sống", c1: "#262626", c2: "#E8E1D8" },
            { id: "pb_khung1_99_phan_tram_co_the_la_ngai", vi: "99% ngại", en: "99% Shy", group_vi: "Lối Sống", c1: "#252525", c2: "#F0E8D9" },
            { id: "pb_khung1_ban_la_gi_ma_toi_phai_ban_tam", vi: "bạn là gì mà tôi phải bận tâm?", en: "Who Are You for Me to Care?", group_vi: "Lối Sống", c1: "#292929", c2: "#EFEFEF" },
            { id: "pb_khung1_chua_som", vi: ".", en: "This Pretty, Maybe in the Next Life", group_vi: "Lối Sống", c1: "#333333", c2: "#F3E5D5" },
            { id: "pb_khung1_dech_quan_tam", vi: "dech quan tam", en: "Don't Care", group_vi: "Lối Sống", c1: "#5D7FAF", c2: "#E6EAF2" },
            { id: "pb_khung1_hoang_tu_am_o", vi: "Hoàng tử", en: "Awkward Prince", group_vi: "Lối Sống", c1: "#292929", c2: "#EFE8DC" },
            { id: "pb_khung1_kho_do_danh", vi: "Khó dỗ dành", en: "Too Much to Handle", group_vi: "Lối Sống", c1: "#292929", c2: "#EFEFEF" },
            { id: "pb_khung1_khong_can_ai_duyet", vi: "k cần ai duyệt", en: "No One's Approval Needed", group_vi: "Lối Sống", c1: "#303030", c2: "#E8E8E8" },
            { id: "pb_khung1_khong_tin_dan_ong", vi: "Không tin đàn ông!", en: "Don't Trust Men", group_vi: "Lối Sống", c1: "#252525", c2: "#F0E0E0" },
            { id: "pb_khung1_loi_cua_tao_a", vi: "Lỗi tao?", en: "Is It My Fault?", group_vi: "Lối Sống", c1: "#252525", c2: "#EEEEEE" },
            { id: "pb_khung1_me_con_dien", vi: "Mẹ con điên =)))", en: "We're Crazy =)))", group_vi: "Lối Sống", c1: "#333333", c2: "#F2E8DB" },
            { id: "pb_khung1_met5_ma_cai_toi5m1", vi: "m5 cai toi 5m", en: "Exhausted, but My Ego Is Huge", group_vi: "Lối Sống", c1: "#292929", c2: "#EAEAEA" },
            { id: "pb_khung1_mo_long_lan_nao_la_du_ma_lan_do", vi: "Mở lòng", en: "Every Time I Open Up, It Hurts", group_vi: "Lối Sống", c1: "#292929", c2: "#EEE2D8" },
            { id: "pb_khung1_noi_ko_buon_la_noi_doi", vi: "ko buồn là nói dối", en: "Saying I'm Fine Is a Lie, Whatever", group_vi: "Lối Sống", c1: "#292929", c2: "#EDE7E1" },
            { id: "trend_camera_an_ninh", vi: "Camera An Ninh", en: "Security Camera", group_vi: "Trending", c1: "#5E6872", c2: "#E2E7EB" },
            { id: "trend_chat_nhom_leak", vi: "Chat Nhóm Leak", en: "Leaked Group Chat", group_vi: "Trending", c1: "#1685F8", c2: "#D7EAFE" },
            { id: "trend_giao_vien_cham_bai", vi: "Giáo Viên Chấm Bài", en: "Teacher Grading", group_vi: "Trending", c1: "#B9424D", c2: "#F4D9D9" },
            { id: "trend_hoa_don_di_choi", vi: "Hóa Đơn Đi Chơi", en: "Going Out Bill", group_vi: "Trending", c1: "#A57B47", c2: "#F4E6C8" },
            { id: "trend_nhiem_vu_hom_nay_la", vi: "Nhiệm vụ hôm nay là", en: "Today's Mission", group_vi: "Trending", c1: "#49A86D", c2: "#D9F0DF" },
            { id: "trend_thong_bao_ngan_hang", vi: "Thông báo ngân hàng", en: "Bank Notification", group_vi: "Trending", c1: "#39A96B", c2: "#D8F1E2" },
            { id: "trend_ve_giu_xe", vi: "Vé Giữ Xe", en: "Parking Ticket", group_vi: "Trending", c1: "#78A66C", c2: "#E1EBD5" },
            { id: "trend_vo_hoc_sinh", vi: "Phiếu bé ngoan", en: "Phiếu bé ngoan", group_vi: "Trending", c1: "#C45252", c2: "#F5DFDF" },
            { id: "trend_bang_tin_khan", vi: "Bảng tin khẩn", en: "Breaking News", group_vi: "Trending", c1: "#D7262E", c2: "#1B263B" },
            { id: "trend_binh_luan_duoc_ghim", vi: "Bình Luận Được Ghim", en: "Pinned Comment", group_vi: "Trending", c1: "#89929B", c2: "#E5E9ED" },
            { id: "pb_khung1_card", vi: "Card Photobooth", en: "Photo Booth Card", c1: "#7E6B5A", c2: "#EFE3D5" },
            { id: "pb_khung1_iphone", vi: "iPhone", en: "iPhone", c1: "#343434", c2: "#E8E8E8" },
            { id: "pb_khung1_khong_buong", vi: "Kh\u00F4ng Bu\u00F4ng", en: "Don't Let Go", c1: "#3F5E68", c2: "#D5E8E8" },
            { id: "pb_khung1_spotifyPC", vi: "Spotify PC", en: "Spotify PC", c1: "#1F1F1F", c2: "#1DB954" },
            { id: "pb_khung4_hoi_ban_hoat_hinh", vi: "Hội Bạn Hoạt Hình", en: "Cartoon Friends", c1: "#F18CC5", c2: "#FFE1F0" },
            { id: "pb_khung4_holo_4cut", vi: "Holo 4 Cut", en: "Holo 4 Cut", c1: "#9B78C8", c2: "#E8DDF7" },
            { id: "pb_khung4_i_love_you", vi: "I Love You", en: "I Love You", c1: "#B3846A", c2: "#F3E5D7" },
            { id: "pb_khung4_inspire_arena", vi: "Inspire Arena", en: "Inspire Arena", c1: "#287AC5", c2: "#D6ECFA" },
            { id: "pb_khung4_ios_home", vi: "iOS Home", en: "iOS Home", c1: "#48A9E8", c2: "#D8F0FD" },
            { id: "pb_khung4_jack97", vi: "Jack 97", en: "Jack 97", c1: "#E7B546", c2: "#F5E8C9" },
            { id: "pb_khung4_khung_long_pastel", vi: "Khủng Long Pastel", en: "Pastel Dinosaurs", c1: "#B6D995", c2: "#EAF4D9" },
            { id: "pb_khung4_locket_reactions", vi: "Locket Reactions", en: "Locket Reactions", c1: "#343434", c2: "#F4C542" },
            { id: "pb_khung4_loopy_tra_sua", vi: "Loopy Trà Sữa", en: "Loopy Milk Tea", c1: "#F18BAE", c2: "#FFE1E9" },
            { id: "pb_khung4_meo_tiem_banh", vi: "Mèo Tiệm Bánh", en: "Bakery Cats", c1: "#E8A978", c2: "#F9E8C9" },
            { id: "pb_khung4_merry_christmas", vi: "Merry Christmas", en: "Merry Christmas", c1: "#111111", c2: "#E5D6D0" },
            { id: "pb_khung4_minions", vi: "Minions", en: "Minions", c1: "#F8D13C", c2: "#DDECF8" },
            { id: "pb_khung4_ngay_moi", vi: "Ngày Mới", en: "A New Day", c1: "#35A66A", c2: "#EBD1E1" },
            { id: "pb_khung4_one_piece", vi: "One Piece", en: "One Piece", c1: "#F4A93F", c2: "#D9E8F4" },
            { id: "pb_khung4_pudding_vang", vi: "Pudding Vàng", en: "Yellow Pudding", c1: "#F2B86E", c2: "#FFF0CE" },
            { id: "pb_khung4_ripped_paper_4cut", vi: "Ripped Paper 4 Cut", en: "Ripped Paper 4 Cut", c1: "#C24042", c2: "#F3DDD5" },
            { id: "pb_khung4_scrapbook_do", vi: "Scrapbook Đỏ", en: "Red Scrapbook", c1: "#A83332", c2: "#F3E6D9" },
            { id: "pb_khung4_scrapbook_ripped_4cut", vi: "Scrapbook Ripped 4 Cut", en: "Scrapbook Ripped 4 Cut", c1: "#8B684A", c2: "#EADCCB" },
            { id: "pb_khung4_scrapbook_xanh", vi: "Scrapbook Xanh", en: "Blue Scrapbook", c1: "#8BB6D2", c2: "#E5F1F8" },
            { id: "pb_khung4_snoopy", vi: "Snoopy", en: "Snoopy", c1: "#82B9DC", c2: "#DDEFFC" },
            { id: "pb_khung4_snoopy_instagram", vi: "Snoopy Instagram", en: "Snoopy Instagram", c1: "#F6A0C1", c2: "#FCE3ED" },
            { id: "pb_khung4_soulmate_film", vi: "Soulmate Film", en: "Soulmate Film", c1: "#6A5142", c2: "#E7D6BD" },
            { id: "pb_khung4_tho_dau_tay", vi: "Thỏ Dâu Tây", en: "Strawberry Bunny", c1: "#E58AA5", c2: "#FBE2E9" },
            { id: "pb_khung4_thuy_thu_mat_trang", vi: "Thủy Thủ Mặt Trăng", en: "Sailor Moon", c1: "#E783C2", c2: "#F8DDF1" },
            { id: "pb_khung4_tiem_banh_mat_ong", vi: "Tiệm Bánh Mật Ong", en: "Honey Bakery", c1: "#F1B976", c2: "#F9E7BE" },
            { id: "pb_khung4_totoro", vi: "Totoro", en: "Totoro", c1: "#90AE7A", c2: "#E5EEDB" },
            { id: "pb_khung4_totoro_rung_xanh", vi: "Totoro Rừng Xanh", en: "Totoro Forest", c1: "#6D9A76", c2: "#DCEBDD" },
            { id: "pb_khung4_vit_da_ngoai", vi: "Vịt Dã Ngoại", en: "Duck Picnic", c1: "#F0C05C", c2: "#F9EBC6" },
            { id: "pb_khung4_vit_vuon_hoa", vi: "Vịt Vườn Hoa", en: "Duck Flower Garden", c1: "#E6A1C1", c2: "#F7E1EC" },
            { id: "pb_khung4_cham_bi", vi: "Chấm Bi", en: "Polka Dots", c1: "#F27AA5", c2: "#FFE1EC" },
            { id: "pb_khung4_cham_bi_den", vi: "Chấm Bi Đen", en: "Black Polka Dots", c1: "#242424", c2: "#A6A6A6" },
            { id: "pb_khung4_denim_ripped_2x2", vi: "Denim Rách 4 Ô", en: "Ripped Denim 4-Cell", c1: "#315F91", c2: "#9BB9D6" },
            { id: "pb_khung4_film", vi: "Film 4 Ô", en: "4-Cell Film", c1: "#353535", c2: "#D6C4A3" },
            { id: "pb_khung4_foto_lush", vi: "Foto Lush", en: "Foto Lush", c1: "#E78B78", c2: "#F5D5B7" },
            { id: "pb_khung4_happy_birthday", vi: "Chúc Mừng Sinh Nhật", en: "Happy Birthday", c1: "#F27E9D", c2: "#FFD56A" },
            { id: "pb_khung4_happy_snap", vi: "Happy Snap", en: "Happy Snap", c1: "#F7B842", c2: "#FFE69A" },
            { id: "pb_khung4_koala_may_xanh", vi: "Koala Mây Xanh", en: "Koala Blue Clouds", c1: "#62B8D5", c2: "#C5ECF5" },
            { id: "pb_khung4_kuromi_no_tim", vi: "Kuromi Nơ Tím", en: "Kuromi Purple Bow", c1: "#7951A1", c2: "#E6B7F2" },
            { id: "pb_khung4_likeble", vi: "Likeble", en: "Likeble", c1: "#E978A5", c2: "#F8C5D8" },
            { id: "pb_khung4_shin1", vi: "Shin 1", en: "Shin 1", c1: "#4A9A67", c2: "#B8D77B" },
            { id: "pb_khung4_shin2", vi: "Shin 2", en: "Shin 2", c1: "#3D8F76", c2: "#B4DCCB" },
            { id: "pb_khung4_shin3", vi: "Shin 3", en: "Shin 3", c1: "#E75A4F", c2: "#F6C36A" },
            { id: "pb_khung4_sky_diary", vi: "Nhật Ký Bầu Trời", en: "Sky Diary", c1: "#70B7E5", c2: "#D6EEFF" },
            { id: "pb_khung4_smile", vi: "Nụ Cười", en: "Smile", c1: "#F5C84C", c2: "#FFD6A5" },
            { id: "pb_khung4_so_cool", vi: "So Cool", en: "So Cool", c1: "#3E83B8", c2: "#A9D9F0" }
            // thêm khung mới: { id: "my_ten_khung", vi: "...", en: "...", c1: "#hex", c2: "#hex" },
        ];
        var MY_VER = 6;   // tăng số này khi đổi ảnh để app tải lại, tránh dùng bản cũ trong bộ nhớ đệm
        var SEC_VI = "Photobooth & Khung ảnh (beta)", SEC_EN = "Photobooth & Frame (beta)";

        var cfgM = JSON.parse(obj.entries.camera_filter_config || "{}");
        cfgM.remote_filters = cfgM.remote_filters || [];
        cfgM.picker_filters = cfgM.picker_filters || [];
        cfgM.sheet_filters = cfgM.sheet_filters || [];
        var ids = [], idsOnePhoto = [], idsTwoPhotos = [], idsThreePhotos = [], idsFourPhotos = [], idsCmt = [], idsLifestyle = [], idsTrending = [];
        MY_FRAMES.forEach(function (m) {
            var assetBase = m.id.indexOf("my_") === 0 ? LEGACY_MY_BASE : MY_BASE;
            var img = assetBase + "/" + m.id + ".png?v=" + MY_VER;
            var ico = m.id.indexOf("my_") === 0 ? assetBase + "/" + m.id + "_icon.png?v=" + MY_VER : img;
            var category = m.group_vi || (m.id.indexOf("pb_khung1_") === 0 ? "Photobooth 1 \u1EA2nh \uD83D\uDCF8"
                : m.id.indexOf("pb_khung4_") === 0 ? "Photobooth 4 \u1EA2nh \uD83D\uDCF8"
                : m.id.indexOf("cmt_") === 0 ? "CMT"
                : SEC_VI);
            var entry = {
                uid: m.id, id: m.id, name: m.vi, title: { en: m.en, vi: m.vi },
                category: category, prompt: m.en, style: "cutout", overlay: true,
                imageUrl: img, iconUrl: ico, overlayImageUrl: img, overlayImageURL: img,
                tintColor: m.c2, colors: [m.c1, m.c2], captureButtonColors: [m.c1, m.c2],
                icon: { url: ico, iconUrl: ico, remoteImage: ico, sfSymbol: "heart.fill", symbol: "heart.fill", emoji: "" },
                outputUrl: null, badge: "NEW", is_ai: false,
                filterType: "cutout", type: "normal", filter_type: "normal",
                is_photobooth: false, photobooth_template_id: null, productUrl: null,
                textColor: "#FFFFFF", referenceImages: [], scale: 100, offset_x: 0, offset_y: 0
            };
            cfgM.remote_filters = cfgM.remote_filters.filter(function (f) { return f.uid !== m.id; });
            cfgM.remote_filters.push(entry);
            if (cfgM.picker_filters.indexOf(m.id) < 0) cfgM.picker_filters.push(m.id);
            if (m.group_vi === "Lối Sống") idsLifestyle.push(m.id);
            else if (m.group_vi === "Trending") idsTrending.push(m.id);
            else if (m.id.indexOf("pb_khung1_") === 0) idsOnePhoto.push(m.id);
            else if (m.id.indexOf("pb_khung2_") === 0) idsTwoPhotos.push(m.id);
            else if (m.id.indexOf("pb_khung4_") === 0) idsFourPhotos.push(m.id);
            else if (m.id.indexOf("cmt_") === 0) idsCmt.push(m.id);
            else ids.push(m.id);
        });
        var availableFilterIds = Object.create(null);
        cfgM.remote_filters.forEach(function (f) {
            var filterId = f && (f.uid || f.id);
            if (filterId) availableFilterIds[filterId] = true;
        });
        var groups = [], groupedFilterIds = Object.create(null);
        var groupTemplates = [
            {"id":"group_carrot_holiday","title":{"en":"Holidays 2027 🎄","vi":"Lễ Hội 2027 🎄"},"filter_ids":["my_noel_4cell","my_noel_polaroid","my_new_year_2027","my_tet_dinh_mui_4cell","my_li_xi_1cell","my_valentine_heart"]},
            {"id":"group_carrot_trend","title":{"en":"Carrot Trends ✨","vi":"Trend Của Carrot ✨"},"filter_ids":["my_ban_tin_nong","my_hoa_don_1cell","my_y2k_4cell","my_film_strip_3cell","my_pink_4cell","my_hello_kitty_4cell","my_pink_polaroid"]},
            {"id":"group_photobooth","title":{"en":"PhotoBooth 4 \u1ea3nh \ud83d\udcf8","vi":"PhotoBooth 4 \u1ea3nh \ud83d\udcf8"},"filter_ids":["pb_khung4_merry_christmas","pb_khung4_christmas_palette","pb_khung4_happy_birthday","pb_khung4_shin1","pb_khung4_shin2","pb_khung4_shin3","pb_khung4_smile","pb_khung4_scrapbook_do","pb_khung4_inspire_arena","pb_khung4_my_vault","pb_khung4_cham_bi","pb_khung4_cham_bi_den","pb_khung4_likeble","pb_khung4_razzle","pb_khung4_your_title","pb_khung4_soulmate_film","pb_khung4_mimi","pb_khung4_fairy_film","pb_khung4_foto_lush","pb_khung4_photoism","pb_khung4_twinkle_booth","pb_khung4_equinox","pb_khung4_i_love_you","pb_khung4_film","pb_khung4_dream_cream","pb_khung4_berry_days","pb_khung4_scrapbook","pb_khung4_so_cool","pb_khung4_happy_snap","pb_khung4_sky_diary","pb_khung4_4cut","pb_khung4_holo_4cut","pb_khung4_scrapbook_ripped_4cut","pb_khung4_ripped_paper_4cut","pb_khung4_denim_ripped_2x2","pb_khung4_dem_day_sao","pb_khung4_stardust","pb_khung4_kodak400","pb_khung4_bloom_diary","pb_khung4_besties","pb_khung4_snoopy_instagram","pb_khung4_ngay_moi","pb_khung4_ios_home","pb_khung4_locket_reactions","pb_khung4_jack97"]},
            {"id":"group_photobooth_2","title":{"en":"Hai \u0110\u1ee9a M\u1ed9t Khung \ud83d\udc9e","vi":"Hai \u0110\u1ee9a M\u1ed9t Khung \ud83d\udc9e"},"filter_ids":["pb_khung2_Polaroid_vintage","pb_khung2_merry_christmas","pb_khung2_soulmate","pb_khung2_love_postcard","pb_khung2_camera_pic","pb_khung2_anhdep","pb_khung2_di_choi_thoi","pb_khung2_thelove","pb_khung2_outfit","pb_khung2_thu_tinh","pb_khung2_tin_nong","pb_khung2_thang_ngay_ben_nhau","pb_khung2_may_anh","pb_khung2_ki_niem","pb_khung2_khi_tinh_iu_den","pb_khung2_khi_e_vang","pb_khung2_dieu_em_uoc_ao","pb_khung2_shin_chan","pb_khung2_cafeday","pb_khung2_dual_camera","pb_khung2_anhco","pb_khung2_len_do"]},
            {"id":"group_trend_comment_tiktok","title":{"en":"C\u01b0 D\u00e2n M\u1ea1ng N\u00f3i G\u00ec \ud83d\udcac","vi":"C\u01b0 D\u00e2n M\u1ea1ng N\u00f3i G\u00ec \ud83d\udcac"},"filter_ids":["cmt_siuu","cmt_phai_luon_tu_te","cmt_chi_can_mot_vet_xuoc","cmt_sontung","cmt_locket","cmt_binh_luan_minh_tue","cmt_xinh","cmt_posst","cmt_flash","cmt_duanma","cmt_dichup","cmt_chuano","cmt_anhdim","cmt_lien_quan_love_lop"]},
            {"id":"group_camera_filters","title":{"en":"Camera Filter \ud83c\udf9e\ufe0f","vi":"Camera Filter \ud83c\udf9e\ufe0f"},"filter_ids":["photo_effect_co_dien","photo_effect_dem_xanh","photo_effect_film","photo_effect_matte","photo_effect_nhat","photo_effect_pastel","photo_effect_teal_va_cam","photo_effect_trang_den","photo_effect_tuong_phan","photo_effect_am_ap","photo_effect_mat_lanh","photo_effect_am_mat_ong","photo_effect_blue_hour","photo_effect_film_nau","photo_effect_hong_milk","photo_effect_lo_sang_film","photo_effect_matcha","photo_effect_tim_y2k","photo_effect_xanh_film"]},
            {"id":"group_single_frame","title":{"en":"Khung Vi\u1ec1n Hot Trend \ud83d\uddbc\ufe0f","vi":"Khung Vi\u1ec1n Hot Trend \ud83d\uddbc\ufe0f"},"filter_ids":["pb_khung1_locket_camera","pb_khung1_spotifyPC","pb_khung1_spotify_hong","pb_khung1_camfuji","pb_khung1_menu_ios","pb_khung1_iphone","pb_khung1_tivi","pb_khung1_the_gioi_cua_2_ta","pb_khung1_Camera_iPhone","pb_khung1_khong_buong","pb_khung1_selflove","pb_khung1_thu_tinh","pb_khung1_ptb","pb_khung1_oi_tinh_yeu","pb_khung1_card","pb_khung1_love_e_nhiu","pb_khung1_ki_niem_tuoi_dep","pb_khung1_ins","pb_khung1_hoi_chieu_troi_mua","pb_khung1_dia","pb_khung1_chuong_cuoi","pb_khung1_maytinh","pb_khung1_mat_tin_hieu","pb_khung1_ronaldo_cr7","pb_khung1_snoopy_may_anh"]},
            {"id":"group_trend","title":{"en":"Trend Hot \ud83d\udd25","vi":"Trend Hot \ud83d\udd25"},"filter_ids":["trend_gay_meter","weekday_depth","pb_khung1_chua_som","trend_bang_tin_khan","trend_ve_giu_xe","trend_vo_hoc_sinh","trend_giao_vien_cham_bai","trend_nhiem_vu_hom_nay_la","trend_hoa_don_di_choi","trend_binh_luan_duoc_ghim","trend_camera_an_ninh","trend_thong_bao_ngan_hang","trend_chat_nhom_leak"]},
            {"id":"group_mood_quotes","title":{"en":"T\u00e2m Tr\u1ea1ng & C\u00e0 Kh\u1ecba \ud83d\udcac","vi":"T\u00e2m Tr\u1ea1ng & C\u00e0 Kh\u1ecba \ud83d\udcac"},"filter_ids":["pb_khung1_khong_can_ai_duyet","pb_khung1_ban_la_gi_ma_toi_phai_ban_tam","pb_khung1_ong_troi_that_bat_cong","pb_khung1_yeu_giau_chu_co_phai_yeu_dau_dau_ma_doi_ghen","pb_khung1_me_con_dien","pb_khung1_thieu_vang_ngot_ngao_cua_em","pb_khung1_loi_cua_tao_a","pb_khung1_tao_song_sao","pb_khung1_tuyet_vong","pb_khung1_dech_quan_tam","pb_khung1_met5_ma_cai_toi5m1","pb_khung1_99_phan_tram_co_the_la_ngai","pb_khung1_noi_ko_buon_la_noi_doi","pb_khung1_mo_long_lan_nao_la_du_ma_lan_do","pb_khung1_uoc_gi_buon_cung_ra_tien","pb_khung1_han_toan","pb_khung1_khong_tin_dan_ong","pb_khung1_kho_do_danh","pb_khung1_xinh_gai_tinh_quai","pb_khung1_song_basic","pb_khung1_hoang_tu_am_o","pb_khung1_siri_tua_den_doan_giau","pb_khung1_siri_khoi_phuc_so_du","pb_khung1_nhin_lai_quang_thoi_gian","pb_khung1_ngoc_nghech"]},
            {"id":"group_goofy","title":{"en":"R\u1ea1p Xi\u1ebfc Trung \u01af\u01a1ng \ud83e\udd2a","vi":"R\u1ea1p Xi\u1ebfc Trung \u01af\u01a1ng \ud83e\udd2a"},"filter_ids":["pb_khung1_meme_meo","pb_khung1_faker","pb_khung3_fruit","pb_khung1_mona_lisa","pb_khung2_monkey","pb_khung1_messi","pb_khung1_ronaldo_cup","pb_khung2_cuoi_vespa","pb_khung1_anh_tho","pb_khung1_the_hinh","pb_khung1_matmoc"]},
            {"id":"group_frames","title":{"en":"Khung Xinh H\u1ebft C\u1ee9u \ud83c\udf80","vi":"Khung Xinh H\u1ebft C\u1ee9u \ud83c\udf80"},"filter_ids":["pb_khung1_color","pb_khung1_meow","pb_khung1_sao_nen_trang","pb_khung1_nen_mua","pb_khung1_cute","pb_khung1_luffy","pb_khung1_frame_classic_pb","pb_khung1_hello_kitty_pastel_ngot_ngao","pb_khung1_hello_kitty_hong_pastel","pb_khung1_pastel_vien_ren","pb_khung1_hoa_pastel_vien_xanh_xinh","pb_khung1_spiderred","pb_khung1_khong_gian_xanh_pastel","pb_khung1_ngoi_sao_hong_pastel","pb_khung1_pastel_so_hai_cau","pb_khung1_shin_chan","pb_khung1_anh_hellokitty_v_sao","pb_khung1_xanh_tay_sao_vang","pb_khung1_sinh_nhat_hello_kitty","pb_khung1_y2k_silver_holo","pb_khung1_denim_ripped","pb_khung1_film_nostalgia","pb_khung1_photobooth_cute","pb_khung1_sao_kinh_mo"]},
            {"id":"group_hot_ai_3d","title":{"en":"AI 3D Hot \ud83d\udd25","vi":"AI 3D Hot \ud83d\udd25"},"filter_ids":["ai_tai_tho","ai_mu_ngu_khoc","ai_jollibee","ai_nak_ve_than","ai_gojo_satoru","ai_shopee_food","ai_fireworks","ai_harry_potter","ai_minecraft","ai_fire_flame","ai_giant_spider","ai_ocean_underwater","ai_ufo_alien","ai_sweet_hearts","ai_volcano_lava","ai_rain_storm","ai_fortnite_llama","ai_watercolor_art","ai_golden_hour"]},
            {"id":"group_mischief","title":{"en":"H\u00e0i h\u01b0\u1edbc","vi":"H\u00e0i h\u01b0\u1edbc"},"filter_ids":["okay_wig","influencer","looks_maxxing","toothless","bye_brows","ai_spooky_ghost","ai_cute_zombie"]},
            {"id":"group_appearance","title":{"en":"Ngo\u1ea1i h\u00ecnh","vi":"Ngo\u1ea1i h\u00ecnh"},"filter_ids":["bowling_ball","blonde_bleached","beard","bob_cut","buns","tatted","mohawk","braces","bye_brows","ai_rose_flower","ai_jungle_leaf"]},
            {"id":"group_event","title":{"en":"S\u1ef1 ki\u1ec7n","vi":"S\u1ef1 ki\u1ec7n"},"filter_ids":["pb_khung1_locket","slimed","princess","disco_lights","cash_money","happy_birthday"]},
            {"id":"group_cute","title":{"en":"D\u1ec5 th\u01b0\u01a1ng","vi":"D\u1ec5 th\u01b0\u01a1ng"},"filter_ids":["cutesy","sticker_face","flower_crown","love_bug"]},
            {"id":"group_costume","title":{"en":"Trang ph\u1ee5c","vi":"Trang ph\u1ee5c"},"filter_ids":["wedding","cowboy_cowgirl","giraffe","clown","ai_shrek_ogre","ai_superhero_cape","ai_pirate_hat"]},
            {"id":"group_holiday","title":{"en":"Ng\u00e0y l\u1ec5","vi":"Ng\u00e0y l\u1ec5"},"filter_ids":["easter_bunney_cutout","easter_chick_cutout","bearded","leprechaun","lucky_face","ai_sweet_hearts","elf_cutout","santa_cutout","frosty"]}
        ];
        groupTemplates.forEach(function (group) {
            var validIds = group.filter_ids.filter(function (id) { return !!availableFilterIds[id]; });
            if (!validIds.length) return;
            validIds.forEach(function (id) { groupedFilterIds[id] = true; });
            groups.push({ id: group.id, title: group.title, filter_ids: validIds, filterIds: validIds });
        });
        function addRemainingGroup(id, title, filterIds) {
            var remaining = filterIds.filter(function (filterId) {
                return availableFilterIds[filterId] && !groupedFilterIds[filterId];
            });
            if (!remaining.length) return;
            remaining.forEach(function (filterId) { groupedFilterIds[filterId] = true; });
            groups.push({ id: id, title: title, filter_ids: remaining, filterIds: remaining });
        }
        addRemainingGroup("group_photobooth_1_other", { en: "Photobooth 1 Photo", vi: "Photobooth 1 Photo" }, idsOnePhoto);
        addRemainingGroup("group_photobooth_2_other", { en: "Two Photo Frames", vi: "Two Photo Frames" }, idsTwoPhotos);
        addRemainingGroup("group_photobooth_4_other", { en: "Photobooth 4 Photos", vi: "Photobooth 4 Photos" }, idsFourPhotos);
        addRemainingGroup("group_lifestyle_other", { en: "Lifestyle", vi: "Lifestyle" }, idsLifestyle);
        addRemainingGroup("group_trending_other", { en: "Trending", vi: "Trending" }, idsTrending);
        addRemainingGroup("group_cmt_other", { en: "Comments", vi: "Comments" }, idsCmt);
        addRemainingGroup("group_other_filters", { en: "Other Filters", vi: "Other Filters" }, ids);
        var ownGroupTitles = [SEC_VI, SEC_EN, "Photobooth 1 Photo", "Photobooth 4 Photos", "Lifestyle", "CMT", "Comments", "Trending"].concat(groupTemplates.map(function (group) { return group.title.en; }));
        cfgM.sheet_filters = groups.concat(cfgM.sheet_filters.filter(function (g) {
            var title = g && g.title;
            var vi = typeof title === "string" ? title : title && title.vi;
            var en = typeof title === "object" && title ? title.en : "";
            return ownGroupTitles.indexOf(vi) < 0 && ownGroupTitles.indexOf(en) < 0;
        }));
        obj.entries.camera_filter_config = JSON.stringify(cfgM);
    } catch (e) {}
}


$done({ body: JSON.stringify(obj) });
}
