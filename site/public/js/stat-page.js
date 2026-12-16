/* global escapeSpecialChars, buildCourseUrl */

$(document).ready(() => {
    const forumStatsTable = $('#forum-stats-table');

    // updateSortIcons();

    forumStatsTable.on('click', 'button[data-action]', function (event) {
        event.preventDefault();

        const button = $(this);
        const action = $(this).data('action');
        const posts = $(this).data('posts');
        const ids = $(this).data('id');
        const timestamps = $(this).data('timestamps');
        const thread_ids = $(this).data('thread_id');
        const thread_titles = $(this).data('thread_titles');
        if (action === 'expand') {
            let currentRow = button.closest('tr');
            for (let i = 0; i < posts.length; i++) {
                let post_string = posts[i];
                post_string = escapeSpecialChars(post_string);
                let thread_title = thread_titles[i];
                thread_title = escapeSpecialChars(thread_title);
                const threadUrl = buildCourseUrl(['forum', 'threads', thread_ids[i]]);
                const expandedRow = $(`
                    <tr id="${ids[i]}" class="forum-stats-detail-row">
                        <td></td>
                        <td>${timestamps[i]}</td>
                        <td><a href="${threadUrl}" target="_blank" rel="noopener noreferrer"><pre class="pre-forum" style="white-space: pre-wrap;">${thread_title}</pre></a></td>
                        <td colspan="2" style="text-align:left;"><a href="${threadUrl}" target="_blank" rel="noopener noreferrer"><pre class="pre-forum" style="white-space: pre-wrap;">${post_string}</pre></a></td>
                        <td></td>
                    </tr>
                `);
                currentRow.after(expandedRow);
                currentRow = expandedRow;
            }
            button.text('Collapse');
            button.data('action', 'collapse');
        }
        else {
            for (let i = 0; i < ids.length; i++) {
                const item = document.getElementById(ids[i]);
                if (item !== null) {
                    item.remove();
                }
            }
            button.text('Expand');
            button.data('action', 'expand');
        }
    });

});
