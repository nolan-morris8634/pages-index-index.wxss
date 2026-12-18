
Page({
  data: {
    videoTitle: "莱博精选短剧",
    videoUrl: "",
    episodes: [
      { id: 1, url: "" },
      { id: 2, url: "" },
      { id: 3, url: "" },
      { id: 4, url: "" },
      { id: 5, url: "" },
      { id: 6, url: "" }
    ]
  },

  selectEpisode(e) {
    const id = e.currentTarget.dataset.id;

    const episode = this.data.episodes.find(
      item => item.id === id
    );

    if (!episode || !episode.url) {
      wx.showToast({
        title: "该剧集暂未上传",
        icon: "none"
      });
      return;
    }

    this.setData({
      videoUrl: episode.url
    });
  }
});
